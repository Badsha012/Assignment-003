/** Problem 04 - (Delete / Store) */
var fileName= "result.pdf";

//write your code here
if(fileName.startsWith('#')){
    console.log('Store');
}else if (fileName.endsWith('.pdf')){
    console.log('Store');

}else if(fileName.endsWith('.doxx')){
    console.log('Store');
}
else{
    console.log('Delete');
}