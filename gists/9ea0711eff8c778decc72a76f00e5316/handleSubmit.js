import jsonp from 'jsonp';

export const handleSubmit = (email) => jsonp(
  `https://XXXX.us8.list-manage.com/subscribe/post-json?u=YYYY&id=ZZZZ&EMAIL=${email}`,
  {
    param: 'c',
  },
  (err, data) => {
    if (err) {
      handleError(err);
    } else {
      handleSuccess(data)
    }
  },
);