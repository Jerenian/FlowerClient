
import { useSelector } from 'react-redux'
import classes from './style.module.scss'
import type { State } from '../../types'
const SuccessBasket = () => {
    const message = useSelector((state: State<'message', Record<'visible', boolean>>) => state.message.visible)
  return (
      <div className={message ? classes.wrapper : classes.unwrapper} >
          <p>Товар добавлен в корзину</p>
      </div>
  )
}

export default SuccessBasket