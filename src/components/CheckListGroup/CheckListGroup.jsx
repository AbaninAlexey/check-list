import './CheckListGroup.scss'
import CheckItem from "../CheckItem"
import {useRef} from "react"
import {motion, AnimatePresence} from "framer-motion"

const CheckListGroup = ({checkList, onClick}) => {

  const nodeRef = useRef(null)

  if (!checkList.length) {
    return (
      <h1>Посты не найдены</h1>
    )
  }

  return (
    <div
      className="check-list-group"
    >
      <AnimatePresence>
        {checkList.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{opacity: 0, y: -20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -20}}
            transition={{duration: 0.3}}
          >
            <CheckItem
              item={item}
              number={index + 1}
              onClick={onClick}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default CheckListGroup