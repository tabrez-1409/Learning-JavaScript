let div = document.querySelectorAll("div");

let observers = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
        let card = entry.target;
        if (entry.isIntersecting) {
            card.classList.add("visible-card");
           // observer.unobserve(card);
        }else{
            card.classList.remove("visible-card");
        }
    });

},
    {
        root: null,
        threshold: .5,
    });

div.forEach(function (card) {
    observers.observe(card);
});