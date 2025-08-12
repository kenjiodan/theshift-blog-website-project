// Scroll change

const header = document.querySelector(".fixed-header");

window.addEventListener("scroll", () => {
    header.classList.toggle('bg-change', window.scrollY > 0)
})

// Filter JS
$(".categories-buttons-style").click(function () {
    const value = $(this).attr("data-filter");
    if (value == "all") {
        $(".news-el-container").show("1000");
    } else {
        $(".news-el-container")
            .not("." + value)
            .hide("1000");
        $(".news-el-container")
            .filter("." + value)
            .show("1000");
    }
});

// Add active to btn
$(".filter-item").click(function () {
    $(this).addClass("active-filter").siblings().removeClass("active-filter")
})
