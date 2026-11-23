let images = document.querySelectorAll("img[data-src]");

const observer = new IntersectionObserver(
    function (entries, observer) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                observer.unobserve(img);
            }
        });
    },
    {
        root: null,
        threshold: 0.2,
    }
);

images.forEach(function (img) {
    observer.observe(img);
});