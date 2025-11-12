<?php
/*
Plugin Name: User Manager
Description: User Manager Tool allows you to manage the wordpress users simply 
Version: 1.0
License: GPL2
Licence URI: http://gnu.org/licenses/old-licenses/gpl-2.0.en.html
Author: Sriram
*/



// Including php files

require_once 'includes/um_dashboard_page.php';
require_once 'includes/um_db_operations.php';


// Appending style

function user_manager_enqueue_styles_and_scripts() {

    wp_enqueue_style('user-manager-style', plugins_url('assets/css/user_manager_style.css', __FILE__),array(),1.0);
    wp_enqueue_script( 'my-script', plugins_url( 'assets/js/user_manager_script.js', __FILE__ ),array(),1.0,true);

    wp_localize_script('my-script', 'userManagerAjax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('um_form_nonce')
    ));

}

add_action('admin_enqueue_scripts', 'user_manager_enqueue_styles_and_scripts');


// Adding plugin navigation in admin-side-menu

function um_user_manager_menu() {

    // Add a top-level menu
    add_menu_page(
        'User Manager',         
        'User Manager',         
        'manage_options',       
        'user-manager',         
        'um_user_manager_page',   
        'dashicons-list-view',
    );

}


// Callback function for the plugin main page

add_action('admin_menu', 'um_user_manager_menu');


function um_user_manager_page() {
            
    um_user_manager_page_content();

}