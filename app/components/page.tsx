type cardprops =    {
    title: string;
    noOfCard:number;
    description:string;
}

 const page = ({title, noOfCard, description}: cardprops) => {


    
  return (
    <div className=" card  rounded  p-4 bg-gray-500" >
        <h1>Card</h1>   
      <h3>{title}{noOfCard}</h3>
      <p>{description}</p>
    </div>
  )
}
export default page;