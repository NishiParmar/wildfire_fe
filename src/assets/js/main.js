$(document).ready(function() {
    $(".sidebar-toggle-icon").click(function() {
        $("#sidebarMenu").toggleClass("close");
    });
});

(function($) {

    /*
     * We need to turn it into a function.
     * To apply the changes both on document ready and when we resize the browser.
     */

    function mediaSize() {
        /* Set the matchMedia */
        if (window.matchMedia('(max-width: 768px)').matches) {
            /* Changes when we reach the min-width  */
            $(".sidebar-toggle-icon").click(function() {
                $("#sidebarMenu").addClass("open");
            });
            $(".sidebar-close-icon").click(function() {
                $("#sidebarMenu").removeClass("open");
            });

        }
    };

    /* Call the function */
    mediaSize();
    /* Attach the function to the resize event listener */
    // window.addEventListener('resize', mediaSize, false);  

})(jQuery);