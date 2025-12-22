isHalwaThere=false;
function waitInQueue(){
        return new Promise((resolve,reject)=>{
          setTimeout(()=>{
            if(isHalwaThere){
              resolve('Buy 1/2 kg halwa');
            }
            else{
              reject('halwa finish');
            }

          }, 1000);


        });

}
async function buyHalwa(){
  try{
  let result=await waitInQueue();
  console.log(result);
}
  catch(error)
  {
    console.log("halwa over");
  }
  }
buyHalwa();
