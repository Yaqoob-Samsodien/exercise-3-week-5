const loginForm=document.getElementById('login-form');
const userInput=document.getElementById('uname');
const passwordInput=document.getElementById('pwd');
const hiddenModal=document.querySelector('.modal')

const validUser= 'Yaqoob'
const validPassWord= '1234'

let sidebarExpanded = false; 

function showModal() {
    const modal = document.querySelector('.modal');
    modal.style.display = 'block';
  }

window.dismissModal = function() {
    const modal = document.querySelector('.modal');
    modal.style.display = 'none';
  }


loginForm.addEventListener('submit',(event)=>{
    event.preventDefault();

   const username=userInput.value=== 'Yaqoob';
    const password=passwordInput.value=== '1234' ;

 if (validateLogin(username,password)){
    window.location.href='index.html';}
 else{
    showModal()
 }

})   

function validateLogin(username,password) {
   console.log(username, password)
   if (userInput && password){
      return true
   }else {
   return false
   }
}

function toggleNav() {
    const sidebar = document.querySelector('.nav-sidebar');
    const sidebarLinks = document.querySelector('.nav-sidebar ul'); 
    const toggleBtn=document.querySelector('.btn-toggle-nav');
    
    sidebarExpanded = !sidebarExpanded;
    
    if (sidebarExpanded) {
      sidebar.style.width = '272px';                                
      toggleBtn.style.transform = 'rotate(90deg)';
      
      setTimeout(() => {
        sidebarLinks.style.visibility = 'visible';
        sidebarLinks.style.opacity = '1';
      }, 30);                                                       
    } else {

      sidebar.style.width = '50px';
      toggleBtn.style.transform = 'rotate(0deg)'; 
                       
      sidebarLinks.style.opacity = '0';
      setTimeout(() => {
        sidebarLinks.style.visibility = 'hidden';
      }, 500);
    }
  }