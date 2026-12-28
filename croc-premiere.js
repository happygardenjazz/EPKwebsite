/* Swaps parts of the homepage over when a release goes live.
   Anything with data-until is removed at that time, and the contents of a
   <template data-from> take its place. Without JavaScript the page keeps
   showing the "until" version. */
(function(){
  var now = Date.now();
  document.querySelectorAll('[data-until]').forEach(function(el){
    if(now >= Date.parse(el.dataset.until)) el.remove();
  });
  document.querySelectorAll('template[data-from]').forEach(function(t){
    if(now >= Date.parse(t.dataset.from)) t.replaceWith(t.content.cloneNode(true));
  });
})();
