import React from 'react'
import { useState } from 'react'

const withPageHelper = Component => props => {
  const [errored, setErrored] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const receivedError = () => {
    setErrored(true)
  }
  const finishedLoading = () => {
    setLoaded(true)
  }
  return (
    <Component
      {...props}
      finishedLoading={finishedLoading}
      receivedError={receivedError}
      pageLoadState={{ errored, loaded }}
    />
  )
}

export default withPageHelper