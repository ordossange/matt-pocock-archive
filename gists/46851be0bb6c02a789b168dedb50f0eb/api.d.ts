type Params = any
type Payload = any
type Meta = any

declare namespace Api {
  function find(
    modelName: string,
    id: string | number,
    params?: Params
  ): Promise<any>

  function findAll(modelName: string, params?: Params): Promise<any>

  function create(
    modelName: string,
    payload: Payload,
    params?: Params,
    meta?: Meta
  ): Promise<any>

  function create(
    modelName: string,
    payload: Payload,
    params?: Params,
    meta?: Meta
  ): Promise<any>

  function destroy(
    modelName: string,
    payload: Payload,
    params?: Params,
    meta?: Meta
  ): Promise<any>

  function patch(payload: Payload, params?: Params, meta?: Meta): Promise<any>
}

export = Api
