// Write your code here
import './index.css'

const TabItem = props => {
  const {eachItem, onClickingTab, isActive} = props
  const {displayText, tabId} = eachItem
  const clickingTab = () => {
    onClickingTab(tabId)
  }
  const styleForActiveTab = isActive ? 'active-tab' : ''
  return (
    <li>
      <button
        onClick={clickingTab}
        type="button"
        className={`tab-items ${styleForActiveTab}`}
      >
        {displayText}
      </button>
    </li>
  )
}

export default TabItem
