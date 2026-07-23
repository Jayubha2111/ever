import { ContactUsImage } from "@/Helper/ContactUsImage";


export const ContactUsPageData = {
 ContentSection: {
  title: "Get In Touch",
  description: "Let's build something great together contact us today",
 


  formFields: [
   {
     name: "name",
     type: "text",
     placeholder: "Enter your full name",
     required: true,
   },
   {
    name: "email",
    type: "email",
    placeholder: "Enter your email address",
    required: true,
   },
   {
    name: "mobile",
    type: "tel",
    placeholder: "Enter your mobile number",
    required: true,
   },
   {
    name: "message",
    type: "textarea",
    placeholder: "Your message (optional)",
    required: false,
   }
   
  ],

  buttontxt: "Send",

  ContactInfo: {
    phone: {
      label: "PHONE", 
      value: "+91 9909915575",
      icon: ContactUsImage.Phoneicon,
    },
    address: {
      label: "ADDRESS",
      value: "1311, Shilp Zaveri, Shyamalcross Road, Vejalpur, Ellisbridge, Ahmedabad, Gujarat, India, 380006",
      icon: ContactUsImage.Addressicon,
    },
    email: {
      label: "EMAIL",
      value: [
             "microbrange@gmail.com",
             "rutikparmar1163@gmail.com",
      ],
      icon: ContactUsImage.Emailicon,
      },
    },
 map: {
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.1234567890123!2d72.5293467!3d23.0152084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84d77ec65d49%3A0x981f0105922fa5b3!2sShilp%20Group%20-%20SHILP%20HOUSE%2C%20Rajpath%20Rangoli%20Rd%2C%20opposite%20Rajpath%20Club%2C%20Bodakdev%2C%20Ahmedabad%2C%20Gujarat%20380059!5e0!3m2!1sen!2sin!4v1734051234567!5m2!1sen!2sin",
},

  },
  };
