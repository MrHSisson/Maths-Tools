"""Render both worksheet copies through Studio and check every page before release."""
import argparse
import json
import shutil
import subprocess
from pathlib import Path

import fitz
from playwright.sync_api import sync_playwright

def proof(page, mode, destination, count):
    page.get_by_text(mode, exact=True).click()
    page.wait_for_function("""count => document.querySelectorAll('article .book-part, article .ws-cell').length === count""", arg=count)
    page.evaluate("""async () => {
      await (await import('/src/shared/katex.ts')).loadKaTeX();
      await new Promise(r => requestAnimationFrame(()=>requestAnimationFrame(r)));
      await document.fonts.ready;
      window.printed=false;
      window.print=()=>{window.printed=true};
    }""")
    page.get_by_text('Print / PDF', exact=True).click()
    page.wait_for_function("window.printed || document.querySelector('[role=alert]')")
    if not page.evaluate("window.printed"):
        raise ValueError(page.locator('[role=alert]').first.inner_text())
    page.emulate_media(media='print')
    try:
        report=page.locator('article').evaluate_all("""pages => pages.map(page=>{
          const cells=[...page.querySelectorAll('.book-part,.ws-cell')];
          const bottom=page.querySelector('footer').getBoundingClientRect().top;
          const warnings=[];
          for (const cell of cells) {
            const rect=cell.getBoundingClientRect();
            const math=[...cell.querySelectorAll('.katex')];
            if (rect.bottom>bottom+1 || cell.scrollWidth>cell.clientWidth+1 ||
                math.some(m=>m.getBoundingClientRect().right>rect.right+1) ||
                cell.querySelector('.katex-error')) warnings.push(cell.title);
          }
          return {parts:cells.length, columns:[...page.querySelectorAll('.book-row:has(h2),.book-row:has(.book-part>b),.ws-grid')].map(n=>+n.dataset.columns), warnings};
        })""")
        pdf=page.pdf(prefer_css_page_size=True,print_background=True)
    finally:
        page.emulate_media(media='screen')
    if sum(r['parts'] for r in report)!=count or any(r['warnings'] or not r['parts'] for r in report):
        raise ValueError(f'{mode} layout failed: {report}')
    with fitz.open(stream=pdf,filetype='pdf') as doc:
        if len(doc)!=len(report):
            raise ValueError('Print page count differs from Studio')
        for i,p in enumerate(doc,1):
            if abs(p.rect.width-595)>2 or abs(p.rect.height-842)>2:
                raise ValueError('Unexpected paper size')
            p.get_pixmap(matrix=fitz.Matrix(1.5,1.5)).save(str(destination/f'{mode}-{i}.png'))
    (destination/f'{mode}.pdf').write_bytes(pdf)
    return report

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('input',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--port',type=int,default=5173)
    args=parser.parse_args()
    subprocess.run(['node',str(Path(__file__).with_name('worksheet.mjs')),'check',str(args.input)],check=True)
    count=len(json.loads(args.input.read_text())['items'])
    args.output.mkdir(parents=True,exist_ok=False)
    with sync_playwright() as w:
        browser=w.chromium.launch(executable_path=shutil.which('chromium'))
        page=browser.new_page(viewport={'width':1440,'height':1200})
        page.goto(f'http://127.0.0.1:{args.port}/worksheets')
        page.locator('input[type=file]').set_input_files(args.input)
        page.wait_for_function("localStorage.length && Object.keys(localStorage).filter(k=>k.startsWith('worksheet:')).length>=2 || document.querySelector('[role=alert]')")
        if page.locator('[role=alert]').count():
            raise ValueError('Studio rejected the input')
        report={m:proof(page,m,args.output,count) for m in ['Pupil','Answers']}
        (args.output/'layout.json').write_text(json.dumps(report,indent=2))
        print(report)
        browser.close()

if __name__=='__main__':
    main()
