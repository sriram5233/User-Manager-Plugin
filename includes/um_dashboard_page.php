<?php


// Callback function: what shows on the menu page
function um_user_manager_page_content()
{

    $um_users = get_users();

    ?>

    <div id="um_plugin_container" class="jost-um-font">

        <div id="um_dashboard_page">

            <h1 id="um_header">Users</h1>

            <div onclick="um_open_form_page()" id="um_adduser_button"><span class="dashicons dashicons-insert"></span>
                &nbsp;Add User</div><br>


            <table id="um_table_container" border="1">

                <tr id="um_table_row_head">

                    <th>S.No</th>
                    <th>Name</th>
                    <th>User Name</th>
                    <th>Email</th>
                    <th>Display Name</th>
                    <th>Role</th>
                    <th>Date & Time Of Creation</th>
                    <th>Actions</th>

                </tr>


                <?php


                $um_s_no = 1;

                foreach ($um_users as $um_users) {

                    $um_user_id = $um_users->ID;

                    $um_user_for_role = get_userdata($um_user_id);
                    $um_role = $um_user_for_role->roles[0];

                    $um_first_name = sanitize_text_field(get_user_meta($um_user_id, 'first_name', true) ?? '');


                    $um_last_name = trim(get_user_meta($um_user_id, 'last_name', true));

                    $um_full_name = trim($um_first_name . " " . $um_last_name);

                    if ($um_full_name == '') {
                        $um_full_name = $um_users->display_name;
                    }

                    ?>


                    <tr>
                        <td><?php echo esc_html($um_s_no) ?></td>

                        <td><?php echo esc_html($um_full_name) ?></td>

                        <td><?php echo esc_html($um_users->user_login) ?></td>

                        <td><?php echo esc_html($um_users->user_email) ?></td>

                        <td><?php echo esc_html($um_users->display_name) ?></td>

                        <td><?php echo esc_html(ucwords($um_role)) ?></td>

                        <td><?php echo esc_html($um_users->user_registered) ?></td>

                        <td id="um_actions_table_column">

                            <div id="um_actions_container">

                                <div id="um_action_edit" onclick="um_update_user(
                                                        '<?php echo esc_html((string) $um_users->ID) ?>',
                                                        '<?php echo esc_html((string) $um_first_name) ?>',
                                                        '<?php echo esc_html((string) $um_last_name) ?>',
                                                        '<?php echo esc_html((string) $um_users->user_login) ?>',
                                                        '<?php echo esc_html((string) $um_users->user_email) ?>',
                                                        '<?php echo esc_html((string) $um_users->display_name) ?>',
                                                        '<?php echo esc_html((string) $um_users->roles[0]) ?>')">
                                    <span class="dashicons dashicons-edit"></span>
                                </div>

                                <div id="um_action_delete"
                                    onclick="um_delete_user('<?php echo esc_html((string) $um_user_id) ?>')">

                                    <span class="dashicons dashicons-trash"></span>

                                </div>

                            </div>

                        </td>

                    </tr>



                    <?php

                    $um_s_no += 1;
                }

                ?>


            </table>

        </div>


        <div id="um_form_page">

            <br>
            <h1 id="um_form_page_header">User Registration Form</h1><br><br>

            <div id="um_form_page_close_button" onclick="um_open_dashboard_page()" class="dashicons dashicons-exit"></div>
            <form action="um_add_user.php">

                <label for="um_first_name" class="um_form_label_field">First Name :
                    <span title="• 2–30 letters only&#10;• No numbers or special characters" class="dashicons um_info_icon dashicons-info-outline"></span>
                </label>
                <input type="text" class="um_form_input_field" id="um_first_name"><br>


                <label for="um_last_name" class="um_form_label_field">Last Name :
                    <span title="• 1–30 letters only&#10;• No numbers or special characters" class="dashicons um_info_icon dashicons-info-outline"></span>
                </label>
                <input type="text" class="um_form_input_field" id="um_last_name"><br>


                <label for="um_user_name" class="um_form_label_field" id="um_user_name_label">Username :
                    <span title="• 4–20 characters long&#10;• Letters, numbers, underscores (_), dots (.) or hyphens (-) allowed" class="dashicons um_info_icon dashicons-info-outline"></span></label>
                </label>
                <input type="text" class="um_form_input_field" id="um_user_name"><br>


                <label for="um_email" class="um_form_label_field">Email :
                    <span title="• Must be a valid email format&#10;• Example: user@example.com" class="dashicons um_info_icon dashicons-info-outline"></span>
                </label>
                <input type="text" class="um_form_input_field" id="um_email"><br>


                <label for="um_display_name" class="um_form_label_field">Display Name :
                    <span title="• 3–50 characters long&#10;• Letters, numbers, spaces, underscores (_), dots (.) or hyphens (-) allowed" class="dashicons um_info_icon dashicons-info-outline"></span>
                </label>
                <input type="text" class="um_form_input_field" id="um_display_name"><br>


                <label for="um_role" class="um_form_label_field">Role :</label><br>
                <select type="text" class="um_form_input_field um_select_drop" id="um_role">
                    <option value="" id="um_drop_null_value">--select role--</option>
                    <option value="administrator">Administrator</option>
                    <option value="contributor">Contributor</option>
                    <!--<option value="viewer">Viewer</option>-->
                    <option value="editor">Editor</option>
                    <option value="subscriber">Subscriber</option>
                    <option value="author">Author</option>
                </select><br>'
                
                <label for="um_password" id="um_password_label" class="um_form_label_field">Password :
                    <span title="• 8–20 characters long&#10;• At least one uppercase letter (A–Z)&#10;• At least one lowercase letter (a–z)&#10;• At least one number (0–9)&#10;• At least one special character (!@#$%^&*)" class="dashicons um_info_icon dashicons-info-outline"></span>
                </label>
                <input type="password" class="um_form_input_field" id="um_password"><br>
                <div onclick="um_show_or_hide_password()" id="um_show_password_text">Show Password</div>

                <label for="um_confirm_password" id="um_confirm_password_label" class="um_form_label_field">Confirm Password
                    :</label>
                <input type="password" class="um_form_input_field" id="um_confirm_password"><br>
                <div onclick="um_show_or_hide_confirm_password()" id="um_show_confirm_password_text">Show Password</div>

            </form>
            <div onclick="um_check_validation_and_submit()" id="um_form_submit_button">Submit</div>

            <div id="um_error_container">
                <div id="um_error_message"><span class="dashicons dashicons-dismiss"></span><span
                        id="um_error_text">&nbsp;&nbsp;Invalid User name</span></div>
            </div>

        </div>
        


        <div id="um_confirmation_popup">

            <div id="um_confirmation_popup_container">
                
                <div id="um_confirmation_popup_content">

                    <p id="um_confirmation_text">Are you sure you want to delete ?</p><br>

                    <div id="um_confirmation_buttons_container">

                        <div id="um_confirmation_yes_button">Yes</div>

                        <div id="um_confirmation_no_button">No</div>

                        <div id="um_confirmation_ok_button">Ok</div>

                    </div>

                </div>

            </div>

        </div>

    </div>


    <?php
}
?>