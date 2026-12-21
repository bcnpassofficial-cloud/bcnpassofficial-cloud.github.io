/* Hides any element carrying data-hide-after="YYYY-MM-DD" once that date has passed
   (the visitor's local date). Used for partner links tied to seasonal events. */
(function () {
  'use strict';
  var d = new Date();
  var today = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  var els = document.querySelectorAll('[data-hide-after]');
  for (var i = 0; i < els.length; i++) {
    if (today > els[i].getAttribute('data-hide-after')) els[i].hidden = true;
  }
  // Renumber sticker lists so hidden entries leave no gaps.
  var lists = document.querySelectorAll('.sticker-streets ol, ol.sticker-streets');
  for (var j = 0; j < lists.length; j++) {
    var nums = lists[j].querySelectorAll('li:not([hidden]) .sticker-num');
    for (var k = 0; k < nums.length; k++) nums[k].textContent = k + 1;
  }
})();
