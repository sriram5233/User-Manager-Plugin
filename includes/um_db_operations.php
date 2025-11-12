<?php

add_action('wp_ajax_add_user_from_js', 'um_add_user_from_js');
add_action('wp_ajax_nopriv_add_user_from_js', 'um_add_user_from_js');

function um_add_user_from_js()
{


    if (isset($_POST['user']) && isset($_POST['nonce']) && wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['nonce'])), 'um_form_nonce')) {

        $um_user_data = json_decode(sanitize_text_field(wp_unslash($_POST['user']), true));

    } else {

        wp_die();

    }



    $um_username = sanitize_user($um_user_data->um_username);
    $um_email = sanitize_email($um_user_data->um_email);
    $um_password = sanitize_text_field($um_user_data->um_password);
    $um_first_name = sanitize_text_field($um_user_data->um_firstname);
    $um_last_name = sanitize_text_field($um_user_data->um_lastname);
    $um_displayname = sanitize_text_field($um_user_data->um_displayname);
    $um_role = sanitize_text_field($um_user_data->um_role);

    // Validate before creating

    if (username_exists($um_username)) {

        wp_send_json(array('status' => 'error', 'message' => 'um_username_exists'));
        wp_die();

    } 
    
    else if (email_exists($um_email)) {

        wp_send_json(array('status' => 'error', 'message' => 'um_email_exists'));
        wp_die();

    } 
    
    else {

        $um_user_id = wp_insert_user(array(
            'user_login' => $um_username,
            'user_pass' => $um_password,
            'user_email' => $um_email,
            'first_name' => $um_first_name,
            'last_name' => $um_last_name,
            'display_name' => $um_displayname,
            'role' => $um_role
        ));

        if (is_wp_error($um_user_id)) {

            wp_send_json(array('status' => 'error', 'message' => "Error: " . $um_user_id->get_error_message()));

        } 
        
        else {

            wp_send_json(array('status' => 'success', 'message' => "User " . esc_html($um_username) . " added successfully", 'user_id' => $um_user_id));

        }

        wp_die();

    }
}






function delete_user_by_id()
{
    
    if (isset($_POST['user_id']) && isset($_POST['nonce']) && wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['nonce'])), 'um_form_nonce')) {

        $um_user_id = intval(sanitize_text_field(wp_unslash($_POST['user_id']), true));

    } else {

        wp_die();

    }


    if ($um_user_id && get_userdata($um_user_id)) {

        require_once(ABSPATH . 'wp-admin/includes/user.php');

        $um_deleted = wp_delete_user($um_user_id);

        if ($um_deleted) {

            wp_send_json(array('status' => 'success', 'message' => 'User Deleted'));

        } else {

            wp_send_json(array('status' => 'error', 'message' => 'Failed to delete user'));

        }

    } else {

        wp_send_json(array('status' => 'error', 'message' => 'Invalid user ID'));

    }

    wp_die();
}

add_action('wp_ajax_delete_user_by_id', 'delete_user_by_id');






function um_update_user_info_callback()
{


    if (!empty($_POST['update_user_id']) && isset($_POST['nonce']) && wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['nonce'])), 'um_form_nonce')) {

        $um_user_id = intval(sanitize_text_field(wp_unslash($_POST['update_user_id']), true));

    } else {

        wp_die();

    }

    $um_user_data = array('ID' => $um_user_id);


    if (!empty($_POST['update_first_name']))
        $um_user_data['first_name'] = sanitize_text_field(wp_unslash($_POST['update_first_name']));
    if (!empty($_POST['update_last_name']))
        $um_user_data['last_name'] = sanitize_text_field(wp_unslash($_POST['update_last_name']));
    if (!empty($_POST['update_email']))
        $um_user_data['user_email'] = sanitize_email(wp_unslash($_POST['update_email']));
    if (!empty($_POST['update_display_name']))
        $um_user_data['display_name'] = sanitize_text_field(wp_unslash($_POST['update_display_name']));
    if (!empty($_POST['update_role']))
        $um_user_data['role'] = sanitize_text_field(wp_unslash($_POST['update_role']));

    $um_update_user = wp_update_user($um_user_data);

    if (is_wp_error($um_update_user)) {

        wp_send_json(array('status' => 'error', 'message' => $um_update_user->get_error_message()));

    } else {

        wp_send_json(array('status' => 'success', 'message' => 'User updated successfully!'));

    }

    wp_die();
}


add_action('wp_ajax_update_user_info', 'um_update_user_info_callback');

