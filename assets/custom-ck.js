

/***** ITG - Ck of js *************/


$(document).ready(function() {
  
  var detabase_url = "https://app.myblueapple.com";
  var customer_email = $(document).find('#reminder_manager_').data('email');  
  
  function fetch_total_reminders(customer_email) {  
    $('#reminder_deta_itg').html('');
     $('#reminder_manager_').hide();
     $('.loader.itg_loader').show();
    $('.custom_container.custom_acordian_').hide();
    var customer_deta_url = detabase_url+'/api/customer-refilreminder'+'?customer_email='+customer_email;
    fetch(customer_deta_url).then(response => {
        if (!response.ok) {
               $('.loader.itg_loader').hide();
               $('#reminder_not_found').show();
          
            throw new Error('Network response was not ok');
          }
        return response.text(); 
    }).then(data => {
       var data_checker = JSON.parse(data);
      if (data_checker.length > 0) {
              for (let i = 0; i < data_checker.length; i++) {
                    var data = data_checker[i];
                         var data_tr = `
                              <tr data="${data.id}">
                                <td>${i + 1}</td>
                                <td>${data.reminder_Name}</td>
                                <td>${data.start_date}</td>
                                <td>${data.duration}</td>
                                <td>${data.next_reminder_date}</td>
                                <td>${data.last_sent}</td>
                                <td>
                                  <button data-startdate="${data.start_date}" data-nexreminderdate="${data.next_reminder_date}" data-duration="${data.duration}" data-remindername="${data.reminder_Name}" data-reminderid="${data.id}" data-reminderkey="${data.customer_email}" class="reminder_manager">
                                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 25" fill="none">
                                  <path d="M12 3.45654H5C4.46957 3.45654 3.96086 3.66726 3.58579 4.04233C3.21071 4.4174 3 4.92611 3 5.45654V19.4565C3 19.987 3.21071 20.4957 3.58579 20.8708C3.96086 21.2458 4.46957 21.4565 5 21.4565H19C19.5304 21.4565 20.0391 21.2458 20.4142 20.8708C20.7893 20.4957 21 19.987 21 19.4565V12.4565" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                  <path d="M18.5 2.95653C18.8978 2.5587 19.4374 2.33521 20 2.33521C20.5626 2.33521 21.1022 2.5587 21.5 2.95653C21.8978 3.35435 22.1213 3.89392 22.1213 4.45653C22.1213 5.01913 21.8978 5.5587 21.5 5.95653L12 15.4565L8 16.4565L9 12.4565L18.5 2.95653Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                  </svg> 
                                  <span class="align_ment">Manage</span>
                                  </button>
                              </td>
                              <td>
                              <button class="${data.status === 'active' ? 'btnactive' : 'btninactive'}">${data.status}</button>
                              </td>
                              <td><button data-reminderkey="${data.id}" class="${data.subscribe_status === 'subscribe' ? 'subscribed' : 'unsubscribed'} unsubscribe_reminder subscribe_maintain">${data.subscribe_status}</button>
                              </td>
                            </tr>
                            `;
                    $('#reminder_deta_itg').append(data_tr);
                }
                $('#reminder_manager_').show();
                $('.loader.itg_loader').hide();
                $('.minimum_reminder_manager').hide();
          } else {
               $('.loader.itg_loader').hide();
               $('#reminder_not_found').show();
        }
    }).catch(error => {
        console.error('Error:', error);
    });
  }
  
  fetch_total_reminders(customer_email);
  
  $(document).on('click','.reminder_manager',function () {
    
    var dataid = $(this).data('reminderid');
    var datakey = $(this).data('reminderkey'); 
    var startdate = $(this).data('startdate'); 
    var nexreminderdate = $(this).data('nexreminderdate');
    var duration = $(this).data('duration'); 
    var remindername = $(this).data('remindername'); 
    var duration = parseInt(duration);  
    var popup_deta_manager = `
      <h2 class="heading_deta">Manage Reminder</h2>
      <p><span class="heading_deta">Email:</span><span id="reminder_deta_changer" data-email="${datakey}" class="content_deta">${datakey}</span></p>
      <p><span class="heading_deta">Reminder Name:</span><input id="reminder_name_deta" type="text" value="${remindername}"></p>
      <p>
        <span class="heading_deta">Duration:</span>
        <select id="duration_deta">
            <option ${duration === 60 ? 'selected' : ''} value="60">60 Days</option>
            <option ${duration === 90 ? 'selected' : ''}  value="90">90 Days</option>
            <option ${duration === 120 ? 'selected' : ''}  value="120">120 Days</option>
        </select>
      </p>
      <div class="manage_dete_config">
          <p><span class="heading_deta">Start Date:</span><input class="" id="start_date_picker" readonly placeholder="MM-DD-YY" min="${startdate}" value="${startdate}"></p>
          <p><span class="heading_deta">Next Reminder Date:</span><input  placeholder="MM-DD-YY"  readonly id="nextremider_date_picker" value="${nexreminderdate}"></p>
      </div>
      <button class="close_button_">
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="30" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18" stroke="#081322" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
              <path d="M6 6L18 18" stroke="#081322" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
      </button>
      <button data-manageid="${dataid}" class="manager_submit_button">Update Reminder</button>
      <button data-manageid="${dataid}" class="remove_reminder_button">Remove Reminder</button>
      `;
    
    
     $('.manage_popup_deta_ck').html(popup_deta_manager);
     $('.manage_popup_deta_ck,.popupoverlay').show();   
    
      var _start_date = `${startdate}`;
      var today, datepicker, afterdate;
      // today = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

      today = new Date(); 
      today.setMonth(today.getMonth() - 3);
    
      afterdate = new Date(); 
      afterdate.setMonth(afterdate.getMonth() + 1);    
    
      datepicker = $('#start_date_picker').datepicker({
            minDate: today,
            dateFormat: 'mm-dd-yy',
            maxDate:afterdate,
            onSelect: function(dateText, inst) {
              var selectedDate = $.datepicker.parseDate('mm-dd-yy', dateText);
              var daysToAdd = parseInt($('#duration_deta').val()); 
              selectedDate.setDate(selectedDate.getDate() + daysToAdd);
              var newDateText = $.datepicker.formatDate('mm-dd-yy', selectedDate);
              $('#nextremider_date_picker').val(newDateText);
        }
      });
  });
  
  $(document).on('click','.manage_popup_deta_ck .close_button_, .popupoverlay',function() {      
       $('.manage_popup_deta_ck,.popupoverlay').hide();
  });
  
  $(document).on('click','.subscribe_maintain',function () {
    var datakey = $(this).data('reminderkey'); 
    var status_check = $(this).hasClass('unsubscribed');
    var popup_deta_manager = `<h2 class="heading_deta top_space">Are you sure you want to change your reminders subscription status?</h2>`;
      if (status_check === true) {
        popup_deta_manager += `<button id="subscribe_manager_unsub" data-id="${datakey}" data-activestatus="active" class="subscribebut unsub">Unsubscribe</button>`;
      } else {
        popup_deta_manager += `<button id="subscribe_manager_sub" data-id="${datakey}"  data-activestatus="inactive" class="subscribebut subscribe" >Subscribe</button>`;
      }
      popup_deta_manager += `<button class="close_button_">
          <svg xmlns="http://www.w3.org/2000/svg" width="26" height="30" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18" stroke="#081322" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
              <path d="M6 6L18 18" stroke="#081322" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
      </button>`;
      $('.manage_popup_deta_ck').html(popup_deta_manager);
      $('.manage_popup_deta_ck,.popupoverlay').show();   
  });


   $(document).on('click','#subscribe_manager_unsub',function () {
      var datakey = $(this).data('id'); 
      var status_check = $(this).hasClass('subscribe');
     if (status_check != true) {       
        const dataToSend = {
          reminder_id: datakey,
          activestatus: 'inactive'
        };
        $('.manage_popup_deta_ck,.popupoverlay').hide();        
        fetch(detabase_url+'/api/customers-refilreminder-statusupdate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dataToSend), 
        }).then((response) => response.json()).then((data) => {
          if (data == 1) {
           fetch_total_reminders(customer_email)
          } else {
            alert('Please try again latter');
          }
        }).catch((error) => {
            console.error('Error:', error);
        });   
       } else {
         alert('Something is went wrong.');
       }
   });

   $(document).on('click','#subscribe_manager_sub',function () {
        var datakey = $(this).data('id'); 
        const dataToSend = {
          reminder_id: datakey,
          activestatus: 'active'
        };
        $('.manage_popup_deta_ck,.popupoverlay').hide();        
        fetch(detabase_url+'/api/customers-refilreminder-statusupdate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dataToSend), 
        }).then((response) => response.json()).then((data) => {
          if (data == 1) {
           fetch_total_reminders(customer_email)
          } else {
            alert('Please try again latter');
          }
        }).catch((error) => {
            console.error('Error:', error);
        });   
    });
  
    $(document).on('change','#duration_deta',function () {
      var days_ = parseInt($(this).val());
      var start_date = $('#start_date_picker').val();
      const inputDate = new Date(start_date); // Replace with your desired date
      const daysToAdd = days_; 
      inputDate.setDate(inputDate.getDate() + daysToAdd);
      function formatDateToYYYYMMDD(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${month}-${day}-${year}`;
      }
      const formattedDate = formatDateToYYYYMMDD(inputDate);
      $('#nextremider_date_picker').val(formattedDate);
    });

    $(document).on('click','.manager_submit_button',function (e) {
        const customer_email = document.getElementById('reminder_deta_changer').getAttribute('data-email'); 
        const reminder_id = e.target.getAttribute('data-manageid'); 
        const reminder_name = document.getElementById('reminder_name_deta').value;
        const duration_deta = document.getElementById('duration_deta').value;
        const start_date = document.getElementById('start_date_picker').value;
        const reminder_next_date = document.getElementById('nextremider_date_picker').value;
        if (reminder_name !== '' ||  duration_deta !== '' || start_date !== '' || reminder_next_date !== '') {
          const dataToSend = {
            reminder_id: reminder_id,
            reminder_name: reminder_name,
            duration_deta: duration_deta,
            start_date: start_date,
            reminder_next_date: reminder_next_date
          };
          $('.manage_popup_deta_ck,.popupoverlay').hide();        
          fetch(detabase_url+'/api/customer-refilreminder-update', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(dataToSend), 
            }).then((response) => response.json()).then((data) => {
            console.log(data);
              if (data == 1) {
                fetch_total_reminders(customer_email);
              } else {
                alert('Please try again latter.');
              }
            }).catch((error) => {
                console.error('Error:', error);
            });   
          } else {
            alert('invalid data')
          }
      });

    $(document).on('click','.remove_reminder_button',function() {
        var this_reminder_id = $(this).data('manageid');
        $('.manage_popup_deta_ck,.popupoverlay').hide();    
        const dataToSend = {
          reminder_id: this_reminder_id,
        }
        fetch(detabase_url+'/api/customers/refilreminder_remove', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(dataToSend), 
        }).then((response) => response.json()).then((data) => {
          if (data == 1) {
            fetch_total_reminders(customer_email);
          } else {
            alert('Please try again latter');
          }
        }).catch((error) => {
            console.error('Error:', error);
        });  
    });

    $(document).on('click','.add_more_refil_reminder_submission',function () {
      $(this).toggleClass('active_acordian');
      var refil_remider_qty = $('#reminder_deta_itg tr').length;
      if (refil_remider_qty >= 5) {
        $('.minimum_reminder_manager').toggle();
      } else {
        $('.content.success_message').hide();
        $('.custom_container.custom_acordian_').toggle();
      }
    });
    
    $(".first_time_reminder .form_submission_reminder").submit(function(event) {
        event.preventDefault();
      
            var this_data = $(".form_submission_reminder").serialize();
            var fname = $(this).data('fname');
            var lname = $(this).data('lname');
            var email_deta = $(this).find('input[name="email"]').val();
            var data_check_reminder = $(document).find('.form_submission_reminder').data('email');
            var customer_deta_url = detabase_url+'/api/customer-refilreminder'+'?customer_email='+email_deta;
      
            fetch(customer_deta_url).then(response => {
                if (!response.ok) {
                  throw new Error('Network response was not ok');
                }
                return response.text(); 
            }).then(data => {
              
              var data_checker = JSON.parse(data);
              if (data_checker.length > 0) {
                $(document).find('.total_success').show();
                $(document).find('.reminder_submission').hide();
              } else {
                  $.ajax({
                      method: "POST",
                      url: detabase_url+"/api/customersrefilreminder",
                      data: this_data,
                      beforeSend: function() {
                        $('.reminder_submission').addClass('submission_proc');
                         $('.reminder_submission').attr('disabled');
                      },
                      success: function(suc) {
                        if (suc == true) {
                          $('.form_submission_reminder').find('.flat-input[name="remindername"]').val("");
                          $('.form_submission_reminder').find('.flat-input[name="startdate"]').val("");
                          $('#reminder_duration').val('90');
                          $('.content.success_message').show();
                          $('.reminder_submission').removeAttr('disabled');
                          $('.reminder_submission').removeClass('submission_proc');   
                          fetch_total_reminders(customer_email);
          
                          if ($(document).find('#sign_me_up').is(':checked')) {
                            // reminder_submisstion_inklaviyo(email_deta, fname, lname);
                            reminder_submission_in_omnisend(email_deta,fname,lname);
                          }
                        } else {
                          console.log(suc);
                          alert('Please try again latter');
                          $('.reminder_submission').removeAttr('disabled');
                          $('.reminder_submission').removeClass('submission_proc');
                        }
                      },
                      error: function name(params) {
                          $('.reminder_submission').removeAttr('disabled');
                          $('.reminder_submission').removeClass('submission_proc');
                      }
                  });
               }                
            }).catch(error => {
                console.error('Error:', error);
            });              
     });

  $(".second_time_reminder .form_submission_reminder").submit(function(event) {
        event.preventDefault();
        var this_data = $(".form_submission_reminder").serialize();
        var fname = $(this).data('fname');
        var lname = $(this).data('lname');
        var email_deta = $(this).find('input[name="email"]').val();
        var data_check_reminder = $(document).find('.form_submission_reminder').data('email');
        var customer_deta_url = detabase_url+'/api/customer-refilreminder'+'?customer_email='+email_deta;
    
        $.ajax({
            method: "POST",
            url: detabase_url+"/api/customersrefilreminder",
            data: this_data,
            beforeSend: function() {
              $('.reminder_submission').addClass('submission_proc');
               $('.reminder_submission').attr('disabled');
            },
            success: function(suc) {
              if (suc == true) {
                  
                  $('.form_submission_reminder').find('.flat-input[name="remindername"]').val("");
                 $('.form_submission_reminder').find('.flat-input[name="startdate"]').val("");
                  $('#reminder_duration').val('90');
                  $('.content.success_message').show();
                  $('.reminder_submission').removeAttr('disabled');
                  $('.reminder_submission').removeClass('submission_proc');   
                  fetch_total_reminders(customer_email);

                if ($(document).find('#sign_me_up').is(':checked')) {
                  // reminder_submisstion_inklaviyo(email_deta, fname, lname);
                  reminder_submission_in_omnisend(email_deta,fname,lname);
                }
              } else {
                console.log(suc);
                alert('Please try again latter');
                $('.reminder_submission').removeAttr('disabled');
                $('.reminder_submission').removeClass('submission_proc');
              }
            },
            error: function name(params) {
                $('.reminder_submission').removeAttr('disabled');
                $('.reminder_submission').removeClass('submission_proc');
            }
        });        
     });

    $(".home_page .form_submission_reminder").submit(function(event) {
        event.preventDefault();
            var this_data = $(".form_submission_reminder").serialize();
            var fname = $(this).data('fname');
            var lname = $(this).data('lname');
            var email_deta = $(this).find('input[name="email"]').val();
            var data_check_reminder = $(document).find('.form_submission_reminder').data('email');
            var customer_deta_url = detabase_url+'/api/customer-refilreminder'+'?customer_email='+email_deta;
      
            fetch(customer_deta_url).then(response => {
                if (!response.ok) {
                  throw new Error('Network response was not ok');
                }
                return response.text(); 
            }).then(data => {
              
              var data_checker = JSON.parse(data);
              var customer_check = $(document).find('.form_submission_reminder').data('login');
              
              if (customer_check == true && data_checker.length >= 5) {
                $('.minimum_reminder_manager').show();
                $('.home_page button.action.submit.flat-button.reminder_submission').hide();
              } else if (customer_check == false && data_checker.length > 0) {
                $(document).find('.total_success').show();
                $(document).find('.home_page button.action.submit.flat-button.reminder_submission').hide();
              } else if (customer_check == true && data_checker.length > 0) {
                 $.ajax({
                      method: "POST",
                      url: detabase_url+"/api/customersrefilreminder",
                      data: this_data,
                      beforeSend: function() {
                        $('.reminder_submission').addClass('submission_proc');
                         $('.reminder_submission').attr('disabled');
                      },
                      success: function(suc) {
                        if (suc == true) {
                          $('.form_submission_reminder').find('.flat-input[name="remindername"]').val("");
                          $('.form_submission_reminder').find('.flat-input[name="startdate"]').val("");
                          $('#reminder_duration').val('90');
                          $('.content.success_message').show();
                          $('.reminder_submission').removeAttr('disabled');
                          $('.reminder_submission').removeClass('submission_proc');   
                                $(document).find('.home_page button.action.submit.flat-button.reminder_submission').hide();
          
                          if ($(document).find('#sign_me_up').is(':checked')) {
                            // reminder_submisstion_inklaviyo(email_deta, fname, lname);
                            reminder_submission_in_omnisend(email_deta,fname,lname);
                          }
                        } else {
                          console.log(suc);
                          alert('Please try again latter');
                          $('.reminder_submission').removeAttr('disabled');
                          $('.reminder_submission').removeClass('submission_proc');
                        }
                      },
                      error: function name(params) {
                          $('.reminder_submission').removeAttr('disabled');
                          $('.reminder_submission').removeClass('submission_proc');
                      }
                  });
              } else {
              }
            }).catch(error => {
                console.error('Error:', error);
            });              
     });

  
    var today, datepicker , afterdate;
   // today = new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate());

    today = new Date(); 
    today.setDate(today.getDate() - 58);
  
    afterdate = new Date(); 
    afterdate.setMonth(afterdate.getMonth() + 1);
  
    datepicker = $('.datepicker').datepicker({
        minDate: today,
        maxDate: afterdate,
        dateFormat: 'mm-dd-yy'
    });

    // function reminder_submisstion_inklaviyo(email_deta, fname, lname) {
    //       var formData = {
    //           g: "WjfuiV", 
    //           $fields: "$first_name, $last_name",
    //           $message: "",
    //           $first_name: fname,
    //           $last_name: lname,
    //           email:email_deta
    //       };
    //       $.ajax({
    //           type: 'Post',
    //           url: '//manage.kmail-lists.com/ajax/subscriptions/subscribe', 
    //           data: formData,
    //           success: function(response) {
    //               console.log('AJAX form submission successful:', response);
    //           },
    //           error: function(xhr, status, error) {
    //               console.error('AJAX form submission error:', error);
    //           }
    //       });
    // }
    function reminder_submission_in_omnisend(email, fname, lname, phone = '', tag = 'refill_reminders') {
      var now = new Date().toISOString();

      var contactData = {
        email: email,
        firstName: fname,
        lastName: lname,
        phone: '',
        status: "subscribed",
        statusDate: now, 
        tags: [tag],
        customProperties: {
          source: "Klaviyo Migration Form",
          submittedAt: now
        }
      };

      $.ajax({
        type: 'POST',
        url: 'https://api.omnisend.com/v3/contacts',
        data: JSON.stringify(contactData),
        contentType: 'application/json',
        headers: {
          'X-API-KEY': '68a38469ab4f8ff06d62f151-DQCvtPGGh9w1J5zi14HcEe0M9NLYalWswLcAzs0yBnLDTLpw2a'
        },
        success: function(response) {
          console.log('✅ Omnisend submission successful:', response);
        },
        error: function(xhr, status, error) {
          console.error('❌ Omnisend submission error:', xhr.responseText || error);
        }
      });
    }


});

