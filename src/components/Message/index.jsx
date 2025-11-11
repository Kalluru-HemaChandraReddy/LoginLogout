import "./index.css"

const Message = props =>{
    const {isLoggedIn}=props 
    const message = isLoggedIn?'Welcome User':'Please Login'
    const classname=isLoggedIn?'green-message':'red-message'

    return <h1 className={classname}>{message}</h1>

}
export default Message