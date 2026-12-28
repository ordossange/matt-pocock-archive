import React, { useEffect, useState } from 'react'

const withFluxStore = ({
  store,
  changeEventKey,
  handleChange
}) => Component => props => {
  const [hasConnected, setHasConnected] = useState(false)
  const [passedDownProps, setPassedDownProps] = useState({})

  const callHandleChangeCallback = () => {
    handleChange({ store, props, setPassedDownProps })
  }

  useEffect(() => {
    store.on(changeEventKey, callHandleChangeCallback)
    setHasConnected(true)
    return () => {
      if (store.removeEventListener) {
        store.removeEventListener(changeEventKey, callHandleChangeCallback)
      }
    }
  }, [])

  if (!hasConnected) {
    return null
  }

  return <Component {...props} {...passedDownProps} />
}

export default withFluxStore
