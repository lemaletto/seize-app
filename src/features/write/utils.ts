const generateRandomImage = async () => {
  try {
    const res = await fetch(
      'https://api.unsplash.com/photos/random?client_id=Zz6UKZJ1lWKXmTsHvmfJobp0XQlL4_aFct5TQ6FTIVA',
      {
        method: 'GET', // *GET, POST, PUT, DELETE, etc.
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    return await res.json();
  } catch (error) {
    throw error;
  }
};

export {generateRandomImage};
