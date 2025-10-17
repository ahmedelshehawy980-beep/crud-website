//selectors
var bookNameInput=document.getElementById("bookmarkName");
var bookUrlInput=document.getElementById("bookmarkURL");
var addBtn=document.getElementById("submitBtn");
var box=document.getElementById("boxInfo");
var closeBtn=document.getElementById("close");
var closeBtn = document.getElementById("closeBtn");
var boxModal = document.querySelector(".box-info");
var myIndex;
var visitBtns;

//local storage
var allBooks=[];
if(localStorage.getItem("productContainer")===null){
    allBooks=[]
}else{
    allBooks=JSON.parse( localStorage.getItem("productContainer"));
    displayBookMarks();
}
//add product
function addProduct(){
    if(validateAllInputs(bookNameInput)&&
     validateAllInputs(bookUrlInput)){
        var books={
        name:bookNameInput.value ,
        url:bookUrlInput.value 
    }
    allBooks.push(books);
    localStorage.setItem("productContainer" , JSON.stringify(allBooks))
    console.log(allBooks);
    clearInput();
    displayBookMarks();
    bookNameInput.classList.remove("is-valid");
    bookUrlInput.classList.remove("is-valid");
    boxInfo.classList.replace("d-block","d-none");  
     }else{
        boxInfo.classList.replace("d-none","d-block");
     }
}
//clear inputs
function clearInput(){
    bookNameInput.value=null;
    bookUrlInput.value=null;
}
//display bookmarks
function displayBookMarks(){
    var cartona= '';
    for(var i=1 ; i < allBooks.length ; i++){
        cartona += `<tr>
                      <td>${i}</td>
                      <td>${allBooks[i].name}</td>
                      <td>
                      <button class="btn btn-visit" id='visitBtn' onclick="visitSites('${allBooks[i].url}')"   data-index="0" fdprocessedid="qbev1r">
                      <i class="fa-solid fa-eye pe-2"></i>
                      Visit
                      </button>
                      </td>
                      <td>
                      <button class="btn btn-delete pe-2"  data-index="0" onclick='deleteBook(${i})' fdprocessedid="dophwc">
                      <i class="fa-solid fa-trash-can"></i>
                       Delete
                      </button>
                     </td>
                     </tr> `
    }
document.getElementById("tableContent").innerHTML=cartona;
}
//visit sites
function visitSites(url){
    if(!url.startsWith("http://") && !url.startsWith("https://")){
        url = "http://" + url;
    }
    window.open(url, "_blank");
}   
//delete book
function deleteBook(index){
    allBooks.splice(index , 1);
    localStorage.setItem("productContainer" , JSON.stringify(allBooks));
    displayBookMarks();
}
//validation
function validateAllInputs(element){
    var val=element.value;
    var id=element.id;

    var regex={
        bookmarkName:/^[A-Za-z0-9]{3,}(\s+[A-Za-z0-9]+)*$/,
        // bookmarkName:/^\w{3,}(\s+\w+)*$/,
        bookmarkURL:/^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/
        // bookmarkURL:/^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9]{2,})(\/[a-zA-Z0-9#]+\/?)*$/
    }
    if(regex[id].test(val)==true){
        element.classList.add("is-valid")
        element.classList.remove("is-invalid") 
        return true;
}
    else{
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")  
        return false;  
}
}
//close modal
function closeModal() {
  boxModal.classList.add("d-none");
} 
//close box when clicking outside
var boxModal = document.getElementById("boxInfo");
function closeBox(event) {
    if (event.target === boxModal) {
        closeModal();
    }
}





 



