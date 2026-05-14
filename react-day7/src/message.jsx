function Message() {
  return (
    <h2>Welcome to React</h2>
  )
}

export default Message
function Message(props) {
  return (
    <h2>Hello {props.name}</h2>
  )
}

export default Message