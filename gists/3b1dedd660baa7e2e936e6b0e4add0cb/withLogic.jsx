import React from 'react'

const withLogic = useLogic => Component => props => {
  const propsToPass = useLogic(props) || {}
  return <Component {...props} {...propsToPass} />
}

export default withLogic
