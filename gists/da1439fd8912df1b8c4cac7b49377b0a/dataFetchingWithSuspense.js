import React, {
  Suspense,
  useRef,
  useState,
  useContext,
  useReducer,
} from "react"
import { StyleSheet, Text, View, ActivityIndicator, Button } from "react-native"

const styles = StyleSheet.create({
  appWrapper: {
    height: "100vh",
  },
  topBar: {
    backgroundColor: "#222",
    width: "100%",
    flexDirection: "row",
    padding: 20,
    minHeight: 60,
  },
  title: {
    fontSize: 24,
    color: "white",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  contentWrapper: {
    padding: 40,
  },
})

export default () => {
  return (
    <View style={styles.appWrapper}>
      <View style={styles.topBar}>
        <Text style={styles.title}>Hello there</Text>
      </View>
      <View style={styles.contentWrapper}>
        <FetchWrapper
          fallback={<ActivityIndicator></ActivityIndicator>}
          failState={<Text>An unknown error occurred</Text>}
        >
          <ViewComponent></ViewComponent>
        </FetchWrapper>
      </View>
    </View>
  )
}

const ViewComponent = () => {
  const [coinDeskData, iconData, magicData, oldSchoolCool] = useFetches(
    "https://api.coindesk.com/v1/bpi/currentprice.json",
    "https://www.reddit.com/r/magicTCG/comments/c311zv/m20_icon_of_ancestrality.json",
    "https://www.reddit.com/r/magicTCG.json",
    "https://www.reddit.com/r/OldSchoolCool.json"
  )

  const clearCache = useClearCache()
  const refetch = useRefetch()

  return (
    <View>
      <Text>Hello World!</Text>
      <Button
        onPress={() =>
          clearCache("https://www.reddit.com/r/OldSchoolCool.json")
        }
        title="Clear Cache"
      ></Button>
      <Button
        onPress={() => refetch("https://www.reddit.com/r/OldSchoolCool.json")}
        title="Silent refetch"
      ></Button>
    </View>
  )
}

const useClearCache = () => {
  const { fetchData, dataObject, clearCache } = useContext(FetchContext)

  return url => {
    clearCache(url)
  }
}

const useRefetch = () => {
  const { fetchData, dataObject, clearCache } = useContext(FetchContext)

  return url => {
    fetchData({ url, refetch: true })
  }
}

const useFetch = url => {
  const { fetchData, dataObject } = useContext(FetchContext)
  fetchData({ url })
  if (dataObject[url]) {
    return dataObject[url]
  }
  throw Promise.resolve()
}

const useFetches = (...urls) => {
  const { fetchData, dataObject } = useContext(FetchContext)
  const data = urls.map(url => {
    fetchData({ url })
    if (dataObject[url]) {
      return dataObject[url]
    }
  })
  if (data.every(Boolean)) {
    return data
  }
  throw Promise.resolve()
}

const FetchContext = React.createContext({})

const initialState = { loadingObject: {}, dataObject: {} }

const reducer = (state = initialState, action = {}) => {
  const { dataObject, loadingObject } = state
  if (action.type === "REPORT_COMPLETE") {
    return {
      dataObject: {
        ...dataObject,
        [action.payload.url]: action.payload.data,
      },
      loadingObject: {
        ...loadingObject,
        [action.payload.url]: false,
      },
    }
  }
  if (action.type === "REPORT_STARTED") {
    return {
      dataObject,
      loadingObject: {
        ...loadingObject,
        [action.payload.url]: true && !action.payload.refetch,
      },
    }
  }

  if (action.type === "CLEAR_CACHE") {
    return {
      loadingObject,
      dataObject: {
        ...dataObject,
        [action.payload.url]: undefined,
      },
    }
  }

  return state
}

const FetchWrapper = ({ fallback, children, failState }) => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [showFailState, setShowFailState] = useState(false)

  const { dataObject, loadingObject } = state

  const shouldShowFallback = Object.values(loadingObject).some(Boolean)

  const fetchData = ({ url, refetch }) => {
    if (!refetch && (dataObject[url] || loadingObject[url])) {
      return
    }
    dispatch({ type: "REPORT_STARTED", payload: { url, refetch } })
    fetch(url)
      .then(result => result.json())
      .then(data => {
        dispatch({
          type: "REPORT_COMPLETE",
          payload: {
            data,
            url,
          },
        })
      })
      .catch(e => {
        setShowFailState(true)
      })
  }

  const clearCache = url => {
    dispatch({ type: "CLEAR_CACHE", payload: { url } })
  }

  if (showFailState) {
    return <>{failState}</>
  }

  if (shouldShowFallback) {
    return <>{fallback}</>
  }

  return (
    <FetchContext.Provider value={{ fetchData, dataObject, clearCache }}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </FetchContext.Provider>
  )
}
