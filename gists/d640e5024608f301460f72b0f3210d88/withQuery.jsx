// React
import JsonApi from 'devour-client'
import apiConfig from 'javascript/config'
import React, { useEffect, useState } from 'react'

const withQuery = ({ makeQuery, mapStateToProps }) => Component => props => {
  const api = new JsonApi(apiConfig)
  api.headers = Object.assign(apiConfig.headers, api.headers)
  api.insertMiddlewareBefore('axios-request', {
    name: 'set-auth-token',
    req: payload => {
      const token = localStorage.getItem('AUTH_TOKEN')
      if (token) {
        api.headers.Authorization = 'Bearer ' + token
        payload.req.headers.Authorization = 'Bearer ' + token
      } else {
        delete api.headers.Authorization
        delete payload.req.headers.Authorization
      }
      return payload
    }
  })

  const [loaded, setLoaded] = useState(false)
  const [data, setData] = useState()
  const [errored, setErrored] = useState(false)

  useEffect(() => {
    makeQuery(api)
      .then(res => {
        setLoaded(true)
        setData(res)
      })
      .catch(err => {
        console.warn(err)
        setErrored(true)
      })
  }, [])

  return (
    <Component {...props} {...mapStateToProps({ data, loaded, errored })} />
  )
}

export default withQuery
