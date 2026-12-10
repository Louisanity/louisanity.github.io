/* Progressive enhancement: the CV remains readable without JavaScript. */
(function () {
  'use strict';
  var printButton = document.getElementById('print-cv');
  if (printButton) {
    printButton.hidden = false;
    printButton.addEventListener('click', function () { window.print(); });
  }
}());
