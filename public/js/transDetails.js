$(document).ready(function() {
    // Assuming fetchTransDetailsRoute is defined correctly

    function fetchTransactionDetails() {
        $.ajax({
            url: fetchTransDetailsRoute,
            method: 'GET',
            success: function(response) {
                if (response) {
                    var options = '<option value="">Select Mpesa Code</option>';
                    response.forEach(function(transaction) {
                        options += '<option value="' + transaction.TransID + '" data-amount="' + transaction.TransAmount + '">' +
                        '<strong>' + transaction.TransID + '</strong> - Amount: ' + transaction.TransAmount +
                        '</option>';

                    });
                    $('#mpesaCode').html(options);
                }
            },
            error: function(xhr, status, error) {
                console.error(xhr.responseText);
            }
        });
    }

    // Call the function to fetch transaction details
    fetchTransactionDetails();

    // Event listener for changing the #mpesaCode dropdown
    $('#mpesaCode').on('change', function() {
        var selectedOption = $(this).val();
        if (selectedOption) {
            $('#paymentReference').val(selectedOption); // Set the selected Mpesa code to paymentReference field
            $('#mpesaCodeGroup').show(); // Hide the Mpesa code group when a code is selected
        }
    });

    // Event listener for changing the #paymentMethod dropdown
    $('#paymentMethod').on('change', function() {
        var selectedMethod = $(this).val();
        if (selectedMethod === 'MPESA') {
            $('#mpesaCodeGroup').show(); // Show the Mpesa code group
        } else {
            $('#mpesaCodeGroup').hide(); // Hide the Mpesa code group
        }
    });
});
