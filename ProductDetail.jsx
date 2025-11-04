import React from "react";

function ProductDetail(props){
    return(
        <>
        <div className="flex flex-col border-2 border-gray-300 my-12 mx-24 md:flex-row  md:h-1/2">

       <div className="max-w-2/3 h-fit p-6  ">
      
      <img className=" object-cover" src="https://websitedemos.net/custom-printing-02/wp-content/uploads/sites/459/2018/06/mug-white.jpg"/>

        </div>
         <div className="flex flex-col h-1/2 p-2">
        <h1 className="text-5xl text-gray-600 py-4">{props.title}</h1>
        <p className="text-3xl font-bold py-2 text-gray-700">{props.price}</p>
        <p className="text-gray-500">Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
            Quia corrupti reiciendis hic, qui
             dolores provident rerum fugiat, magni odio nulla 
             enim voluptate voluptas porro aspernatur! Nisi,
              molestias molestiae saepe sapiente blanditiis 
              praesentium alias quaerat sed illum suscipit expedita ad
               voluptatibus officiis? Similique 
            non quaerat ab rerum cumque voluptatibus minus deleniti!</p>
            <div className=" py-12 ">
            <input className="border border-gray-700 rounded-sm w-10 h-10 "value="1" type="text"></input>
            <button className="bg-red-600 text-white rounded-sm p-2">ADD TO CART</button>
            </div>
            </div>

            </div>
        </>
    )
}

export default ProductDetail