$(".rush").click(function () {
    $("html,body").animate({
        scrollTop: $(".block4").offset().top}, "slow")
});


$(".form-control-input").on("focus" , function () {
    $("#btnSubmit").removeAttr("disabled");
});
function mytime() {
    $("#btnSubmit").removeAttr("disabled");
}


var url = $(location).attr("href"),
    parts = url.split("="),
    last_part = parts[parts.length - 1];
last_part != url && $("#article").val(last_part);


function SubmitForm() {
    $("#btnSubmit").attr("disabled","disabled");
    setTimeout(mytime , 4000);
    var jsFormData = $("#contact-form").serialize();
    $.ajax({
        type: "POST",
        url: "https://docs.google.com/forms/u/0/d/e/1FAIpQLScTv4t1UWtYy3CVUDAC_XGyJTRnpJj7FMQt5l1gXOwZxCIbUQ/formResponse",
        data: jsFormData,
        async: false,
        dataType: "xml",
        success: function (data) {
            SuccessResponse();
        }
    });
    SuccessResponse();
    window.open('thanks.html', '_self');
};

function SuccessResponse() {
    $('#btnSubmit').attr("disabled", 'true');
    $("#contact-form :input").attr('disabled', true);
};

function validateForm() {
    $("#contact-form").validate();
};
$().ready(function () {
    // validate the comment form when it is submitted
    $("#contact-form").validate({
        rules: {
            "entry.710811246": {
                required: true,
                digits: true
            }
        }
    });
});
