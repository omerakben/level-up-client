import clientCredentials from '../utils/client';

const getEvents = () =>
  new Promise((resolve, reject) => {
    fetch(`${clientCredentials.databaseURL}/events`)
      .then((response) => response.json())
      .then(resolve)
      .catch(reject);
  });

const createEvent = async (event) => {
  const post = await fetch(`${clientCredentials.databaseURL}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(event),
  });
  const response = post.json();
  return response;
};

const getSingleEvent = (id) =>
  new Promise((resolve, reject) => {
    fetch(`${clientCredentials.databaseURL}/events/${id}`)
      .then((response) => response.json())
      .then(resolve)
      .catch(reject);
  });

const updateEvent = (id, payload) =>
  new Promise((resolve, reject) => {
    fetch(`${clientCredentials.databaseURL}/events/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })
      .then(resolve)
      .catch(reject);
  });

const deleteEvent = (id) =>
  new Promise((resolve, reject) => {
    fetch(`${clientCredentials.databaseURL}/events/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then((response) => {
        if (response.ok && response.status !== 204) {
          return response.json().then(resolve);
        }
        if (response.ok && response.status === 204) {
          return resolve();
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      })
      .catch(reject);
  });

export { createEvent, deleteEvent, getEvents, getSingleEvent, updateEvent };
