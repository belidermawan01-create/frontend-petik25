// import "./Content.css"
// const Content = ({ nama, membership }) => {
//     const tableStyle = {
//         border: "1px solid black",
//         width: "300px",
//         margin: "10px auto",
//     };

//     const headerStyle = {
//         textAlign: "center",
//         fontWeight: "bold",
//     };

//     const cellStyle= {
//         textAlign: "center",
//     };
    
//     return(
//         <div>
//             <table border={1} style={ tableStyle}>
//                 <thead>
//                     <tr>
//                       <td colSpan={2}  style={ headerStyle }>
//                             {nama} 
//                             </td>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     <tr>
//                       <td colSpan={2} style={ cellStyle } >
//                           {membership}
//                         </td>
//                     </tr>
//                     <tr>
//                         <td style={ cellStyle }>
//                             <button className="btnnnn">Message</button>
//                         </td>
//                         <td style={ cellStyle }>
//                             <button className="btnnnn"> Subscribe</button>
//                         </td>
//                     </tr>
//                 </tbody>
//             </table>
//         </div>
//     )
// }
// export default Content;