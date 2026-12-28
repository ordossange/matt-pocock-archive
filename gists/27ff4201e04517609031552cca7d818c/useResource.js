/** Account manager becomes a wrapped instance of the api which you can perform actions on */
const accountManager = useResource('AccountManagerResource');

/** 'fetch' calls will first check the cache, then return it to the data prop */
accountManager.fetch({ ...params });
accountManager.fetchAll({ ...params });

/** refetch calls will override the cache */
accountManager.refetch({ ...params });
accountManager.refetchAll({ ...params });

/** clear the cache like so: */
accountManager.clearCache();

/** On success, CUD operations will delete the cache */
accountManager.create({ ...params });
accountManager.update({ ...params });
accountManager.deleteById(1);

accountManager.state.loaded;
accountManager.state.errored;
accountManager.state.succeeded;
accountManager.state.data;
