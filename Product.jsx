import React from 'react';

function Product ({title,price , ...rest}){
    return(
<div className="text-4xl text-center" >{title} {price}</div>
    )
}

export default Product