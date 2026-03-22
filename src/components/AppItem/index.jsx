// Write your code here
import './index.css'

const AppItem = props => {
  const {eachItem} = props
  const {appName, imageUrl} = eachItem
  return (
    <li className="app-box">
      <img src={imageUrl} alt={appName} className="app-icons" />
      <p className="para">{appName}</p>
    </li>
  )
}
export default AppItem
