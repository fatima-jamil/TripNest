//cards title nowrap
document.addEventListener("DOMContentLoaded", function() {
    var cards = document.querySelectorAll('.card');
    cards.forEach(function(card) {
      var name = card.querySelector('.card-title');
      if (name.offsetWidth < name.scrollWidth) {
        name.classList.add('ellipsis');
      }
    });
  });