edit_button = document.getElementById('um_action_edit');
delete_button = document.getElementById('um_action_delete');
adduser_button = document.getElementById('um_adduser_button');
um_form_page = document.getElementById('um_form_page');
um_dashboard_page = document.getElementById('um_dashboard_page');
error_container = document.getElementById('um_error_container');
error_text = document.getElementById('um_error_text');

// open form and close dashboard

function um_open_form_page() {

    um_form_page.style.display = 'flex';
    um_dashboard_page.style.display = 'none';

}

// open dashboard and close form

function um_open_dashboard_page() {

    um_form_page.style.display = 'none';
    um_dashboard_page.style.display = 'flex';
    location.reload();
}

// show or hide password

function um_show_or_hide_password() {

    um_password_text = document.getElementById('um_show_password_text');

    value = document.getElementById('um_password');
    value_type = value.type;

    if (value.type === 'password') {
        value.type = 'text';
        um_password_text.innerText = 'Hide Password'
    }

    else {
        value.type = 'password';
        um_password_text.innerText = 'Show Password'
    }

}

// show or hide confirm password

function um_show_or_hide_confirm_password() {

    um_password_text = document.getElementById('um_show_confirm_password_text');

    value = document.getElementById('um_confirm_password');
    value_type = value.type;

    if (value.type === 'password') {
        value.type = 'text';
        um_password_text.innerText = 'Hide Password'
    }

    else {
        value.type = 'password';
        um_password_text.innerText = 'Show Password'
    }

}

// Check validation of add user form

function um_check_validation_and_submit() {


    let um_user_name = document.getElementById('um_user_name').value;
    let um_first_name = document.getElementById('um_first_name').value;
    let um_last_name = document.getElementById('um_last_name').value;
    let um_display_name = document.getElementById('um_display_name').value;
    let um_email = document.getElementById('um_email').value;
    let um_password = document.getElementById('um_password').value;
    let um_confirm_password = document.getElementById('um_confirm_password').value;
    let um_role = document.getElementById('um_role').value


    const regex = {
        username: /^[a-zA-Z0-9_.-]{4,20}$/,
        firstname: /^[A-Za-z]{2,30}$/,
        lastname: /^[A-Za-z]{1,30}$/,
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
        password: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,20}$/,
        displayname: /^[A-Za-z0-9 _.-]{3,50}$/
    };


    function um_validate(field, value) {
        return regex[field].test(value);
    }


    setTimeout(() => {
        error_container.style.display = 'none'
    }, 5000);


    if (um_user_name == '' || um_first_name == '' || um_last_name == '' || um_display_name == '' || um_email == '' || um_password == '' || um_confirm_password == '') {

        console.log('fill all the fields')
        error_container.style.display = 'block';
        error_text.innerHTML = 'Please Fill all the fields';
        return;

    }

    else if (!um_validate("firstname", um_first_name)) {

        console.log('first name invalid')

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid First Name';
        return;

    }

    else if (!um_validate("lastname", um_last_name)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid Last Name';
        return;

    }

    else if (!um_validate("username", um_user_name)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid Username'
        return;

    }

    else if (!um_validate("email", um_email)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid Email';
        return;

    }

    else if (!um_validate("displayname", um_display_name)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid Display Name';
        return;

    }

    else if (um_role == '') {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Select the role';
        return;

    }

    else if (!um_validate("password", um_password)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Weak Password';
        return;

    }

    else if (um_password != um_confirm_password) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Password Mismatch';
        return;

    }



    else {

        um_password.type = 'password';
    
        um_confirmation_and_add(um_user_name,um_first_name,um_last_name,um_display_name,um_email,um_password,um_role);

    }


}

// Delete user function

async function um_delete_user(um_user_id) {

     if(um_user_id == 1){
        
        um_administrator_no_access();
    }


    else{

        um_confirmation_result = await um_confirmation_popup('um_delete');

        if(um_confirmation_result == true){

            jQuery.ajax({
                url: userManagerAjax.ajax_url,
                type: 'POST',
                data: {
                    action: 'delete_user_by_id',
                    user_id: um_user_id,
                    nonce: userManagerAjax.nonce
                },
                success: function (response) {

                    console.log(response.message)

                    um_open_dashboard_page();

                },

                error: function () {

                    console.log('Something Went Wrong')

                }
            });
        }

        else{

            um_open_dashboard_page();

        }


    }
   
}

// Edit user function

function um_update_user(edit_user_id, edit_first_name, edit_last_name, edit_user_name, edit_email, edit_display_name, edit_role) {

    if(edit_user_id == 1){

        um_administrator_no_access();
    }

    else{

        um_open_form_page();

        document.getElementById('um_user_name').value = edit_user_name;
        document.getElementById('um_first_name').value = edit_first_name;
        document.getElementById('um_last_name').value = edit_last_name;
        document.getElementById('um_display_name').value = edit_display_name;
        document.getElementById('um_email').value = edit_email;


        um_option_field_value = edit_role;

        um_select_input_field = document.getElementById('um_role');

        for (var i = 0; i < um_select_input_field.options.length; i++) {

            if (um_select_input_field.options[i].value === um_option_field_value) {

                um_select_input_field.selectedIndex = i;
                break;

            }

        }

        document.getElementById('um_password').style.display = 'none';
        document.getElementById('um_confirm_password').style.display = 'none';

        document.getElementById('um_user_name_label').style.display = 'none';
        document.getElementById('um_user_name').style.display = 'none';

        document.getElementById('um_password_label').style.display = 'none';
        document.getElementById('um_confirm_password_label').style.display = 'none';

        document.getElementById('um_show_password_text').style.display = 'none';
        document.getElementById('um_show_confirm_password_text').style.display = 'none';

        document.getElementById('um_form_submit_button').innerHTML = 'Update';

        document.getElementById('um_form_submit_button').onclick = null;

        document.getElementById('um_form_submit_button').onclick = function () {
            um_update_value_to_database(edit_user_id)
        };

    }

}

// update value to the database

function um_update_value_to_database(edit_user_id) {

    um_user_name = document.getElementById('um_user_name').value;
    um_first_name = document.getElementById('um_first_name').value;
    um_last_name = document.getElementById('um_last_name').value;
    um_display_name = document.getElementById('um_display_name').value;
    um_email = document.getElementById('um_email').value;
    um_role = document.getElementById('um_role').value;

    const regex = {
        username: /^[a-zA-Z0-9_.-]{4,20}$/,
        firstname: /^[A-Za-z]{2,30}$/,
        lastname: /^[A-Za-z]{1,30}$/,
        email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
        displayname: /^[A-Za-z0-9 _.-]{3,50}$/
    };


    function um_validate(field, value) {
        return regex[field].test(value);
    }



    setTimeout(() => {
        error_container.style.display = 'none'
    }, 5000);



    if (um_user_name == '' || um_first_name == '' || um_last_name == '' || um_display_name == '' || um_email == '') {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Please Fill all the fields';

    }

    else if (!um_validate("firstname", um_first_name)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid First Name';

    }

    else if (!um_validate("lastname", um_last_name)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid Last Name';

    }

    else if (!um_validate("username", um_user_name)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid Username'

    }

    else if (um_role == '') {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Select the role'

    }

    else if (!um_validate("email", um_email)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid Email';

    }

    else if (!um_validate("displayname", um_display_name)) {

        error_container.style.display = 'block';
        error_text.innerHTML = 'Invalid Display Name';

    }


    else {

        um_confirmation_and_update(edit_user_id, um_first_name, um_last_name, um_email, um_display_name, um_role);

    }


}

// administrator has no access alert

async function um_administrator_no_access(){

    await um_confirmation_popup('um_no_access');

    um_open_dashboard_page();

}

// confirmation and updating

async function um_confirmation_and_update(edit_user_id, um_first_name, um_last_name, um_email, um_display_name, um_role) {

    um_result = await um_confirmation_popup('um_update');

    if (um_result === true) {

        jQuery.ajax({
            url: userManagerAjax.ajax_url,
            type: 'POST',
            data: {
                action: 'update_user_info',
                update_user_id: edit_user_id,
                update_first_name: um_first_name,
                update_last_name: um_last_name,
                update_email: um_email,
                update_display_name: um_display_name,
                update_role: um_role,
                nonce: userManagerAjax.nonce
            },

            success: function (response) {

                console.log(response.message);
                um_open_dashboard_page();

            },

            error: function (xhr, status, error) {
                console.log('Something Went Wrong !')
            }
        });

    }

    else {

        um_open_dashboard_page();

    }
}

// confirmation and adding

async function um_confirmation_and_add(um_user_name,um_first_name,um_last_name,um_display_name,um_email,um_password,um_role) {

        
    await um_confirmation_popup('um_add');

    if(result == true ){

        const um_adduser_to_php = {
            um_username: um_user_name,
            um_email: um_email,
            um_password: um_password,
            um_firstname: um_first_name,
            um_lastname: um_last_name,
            um_displayname: um_display_name,
            um_role: um_role
        };

        jQuery.ajax({

            url: userManagerAjax.ajax_url,
            type: "POST",

            data: {
                action: 'add_user_from_js',
                user: JSON.stringify(um_adduser_to_php),
                nonce: userManagerAjax.nonce
            },

            success: function (response) {

                if (response.message.trim() == "um_email_exists") {

                    error_container.style.display = 'block';
                    error_text.innerHTML = 'Email Already Exists';

                }

                else if (response.message.trim() == "um_username_exists") {

                    error_container.style.display = 'block';
                    error_text.innerHTML = 'Username Already Exists';

                }

                else {

                    console.log(response.message);
                    um_open_dashboard_page();

                }

            },

            error: function () {

                console.log("Something went wrong");

            }
        });

    }

    else{

        um_open_dashboard_page();

    }
    
}

// Confirmation Popup

async function um_confirmation_popup(um_mode) {

    document.getElementById('um_confirmation_popup').style.display = 'flex';

    um_confirmation_text = document.getElementById('um_confirmation_text');
    um_ok_button = document.getElementById('um_confirmation_ok_button');
    um_yes_button = document.getElementById('um_confirmation_yes_button');
    um_no_button = document.getElementById('um_confirmation_no_button');

    console.log(um_mode + "<br>type :" + typeof (um_mode))

    if (um_mode == 'um_update') {

        um_confirmation_text.innerHTML = 'Are you sure you want to update ?'

        um_yes_button.style.display = 'flex';
        um_no_button.style.display = 'flex';

        result = await um_wait_for_onclick();

        document.getElementById('um_confirmation_popup').style.display = 'none';

        return result;
    }

    if(um_mode == 'um_no_access'){

        um_confirmation_text.innerHTML = 'Seems like you have no access to delete or edit this !';

        um_ok_button.style.display = 'flex';

        result = await um_wait_for_onclick();

        document.getElementById('um_confirmation_popup').style.display = 'none';

        return result;

    }

    if(um_mode == 'um_delete'){

        um_confirmation_text.innerHTML = 'Are you sure you want to delete ?'

        um_yes_button.style.display = 'flex';
        um_no_button.style.display = 'flex';

        result = await um_wait_for_onclick();

        document.getElementById('um_confirmation_popup').style.display = 'none';

        return result;

    }

    if (um_mode == 'um_add') {

        um_confirmation_text.innerHTML = 'Are you sure you want to add this user ?'

        um_yes_button.style.display = 'flex';
        um_no_button.style.display = 'flex';

        result = await um_wait_for_onclick();

        document.getElementById('um_confirmation_popup').style.display = 'none';

        return result;
    }

}

// waiting for promise with asynchronous on onclick events

function um_wait_for_onclick() {

    return new Promise(resolve => {

    document.getElementById('um_confirmation_ok_button').onclick = () => resolve(true);
    document.getElementById('um_confirmation_yes_button').onclick = () => resolve(true);
    document.getElementById('um_confirmation_no_button').onclick = () => resolve(false);

    });

}