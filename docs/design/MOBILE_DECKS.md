# Mobile deck management

## Goal and access
A teacher can find a lesson, file it and correct it between classes with one hand. Opening the title still previews the lesson. A separate Organise action opens a portrait sorter. Retain the existing phone detector, admin session and published player. No phone access to the desktop ribbon, object positioning, slide library, publishing or deck creation. Use sample lessons for testing and keep deployment on hold.

## Delivery sequence

1. **Library first.** Keep By class and By topic independent. Use short list rows with an explicit selection control, deck title for preview and a separate organiser button. Reuse folder creation, renaming, nesting, search and navigation. A selection opens the destination picker. Remove only the current membership, preserve other folders and confirm removing every membership. Report exactly how many moves succeeded. Offer retry for the remainder.
2. **Order.** Inside a real folder start with the displayed sequence. Rearrange by touch handle, arrows or position number. Save the complete list once with orderDecks. Cancel discards the draft. Do not reorder partial search results or the virtual unfiled group. Keep other sort choices available.
3. **Slide sorter.** Show proportional, noninteractive thumbnails. Support order, duplicate with new IDs, confirmed deletion, selection and undo. Protect the last slide and pinned worksheet restrictions. Preview a chosen slide in the existing player. Keep lesson content changes separate from folder writes.
4. **Quick corrections.** Edit the deck name, slide jump label, existing text with formatting preserved, fixed question content and generator settings. Use current authoring components for validation and locked visuals. Save explicit changes through the existing versioned working-copy path. Distinguish local saves from confirmed sharing. Confirm abandoning a draft. Never modify the published copy.
5. **Verification.** Exercise signed-out, signed-in, published and desktop routes, portrait and landscape widths, partial failure, reload, duplicate IDs, undo, and cross-folder membership. Check production build, lint and targeted tests. Review on physical iOS Safari and Android Chrome before broad rollout. Roll back by removing the phone entry points. Existing data uses the same server format.
6. **Follow-up after review.** Add favourites and archive only after choosing device-local versus shared semantics. Cross-deck moves need destination verification before source removal and recovery from partial saves. Slide hiding needs player, print and published-copy support. Add individual generator replacement with a before/after preview. Test long press against native scrolling before adding it. Keep explicit buttons for every gesture.

## Morning walkthrough
Open Decks signed in. Enter a class folder, select two lessons and choose Move. Open the destination, arrange and save, then reload. Switch to Topics to check independent filing. Open Organise, move a slide, correct its text and undo once. Save and preview. Check the saved lesson from a second device after sync. Use a disposable working copy.

## Verification record

The local production build passed. The seven targeted suites passed 88 tests. Chromium at 390 × 844 with simulated touch and mock responses exercised a drag from first to fourth, arrow ordering, partial move failure and retry, keeping another membership, duplicate and undo, correcting text, reloading an unsaved draft, an offline save and retry after reload. Checks included a landscape resize, signed-out and explicitly published routes, and the desktop gallery. No actual lessons were modified. Physical phones and live cross-device sync still need review.

A slide order change is staged until the deck Save button is pressed. Quick edit covers text, fixed question sets, authored question grids, live generators and unpinned generated worksheets. Pinned worksheets cannot be duplicated here. Legacy question banks, specialist diagrams and rich layout changes still use desktop. The device retains a session draft of applied changes when browser storage permits. Use Done before leaving quick edit.
