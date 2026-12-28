## The Right Primitives

Now, it's a case of finding the correct level abstraction, the lowest level primitives that will cover all our bases for logic in hooks.

### withHooks

withHooks allows the component, even if it's a class, to tap in to the power of hooks. This is the wrapper that allows all of the rest of the hooks stuff to work. When it comes time to turn the class into a component, this hook can be taken wholesale and turned into a custom hook, no refactoring required.

```js

export default withHooks((props) => {
  const something = useSomething()
  
  // { something } will be added to the component's props.
  return { ...props, something }
})(Page)

```

### useLocalState / useGlobalState

These form the primitives from which we construct the rest of our state-based code. They are a simple way to use useReducer, which minimises state updates, and can also be switched in and out of redux at will.

```js

const modalState = () => useLocalState({
  initialState: {
    isOpen: false
  },
  actions: {
    openModal: () => ({ isOpen: true }),
    closeModal: () => ({ isOpen: false })
  }
})

const modalStateGlobal = () => useGlobalState({
  key: 'someModal',
  initialState: {
    isOpen: false
  },
  actions: {
    openModal: () => ({ isOpen: true }),
    closeModal: () => ({ isOpen: false })
  }
})

```

### useResource

useResource, as captured in another gist, will allow us to make API resources first-class citizens in our code, treating them as individual units that can be directly edited. They'll also come with their own states attached, and will cache their data in a global store.

```js

const accountManagerResource = useResource('AccountManagerResource');

useEffect(() => {
  accountManagerResource.find({
    include: 'page-images,meta-datum',
    fields: {
      'page-images': 'file,filename',
      'pages': 'content-blocks,page-images,meta-datum',
      'meta-datums': 'title,keywords,description'
    },
    filter: {
      slug: Localisation.home.lower
    }
  })
}, [])

```

### useWatchForTruthy

A very simple, but powerful primitive that allows us to watch for an action, and do something based on the action.

```js

useWatchForTruthy(
  deleteTerritory.hasSucceeded,
  () => {
    console.log('Yay, it worked!')
  }
)

```

### useInjectReducer

This is wholesale stolen from react-boilerplate, and allows you to inject a reducer on the fly. It makes declaring redux state a whole lot easier.

Side node, we should also consider if we need async behaviour for reducers, such as with sagas, or whether we should do this on the fly with hooks. useReduxState handles this very nicely.

```js

useInjectReducer({ key: 'Hey', reducer });

```
