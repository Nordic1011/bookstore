import { useState, useEffect } from 'react';
import './App.css';

import { AwesomeButton } from 'react-awesome-button';
import 'react-awesome-button/dist/styles.css';

import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-material.css';

import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  const [book, setBook] = useState({ title: '', author: '', year: '', isbn: '', price: '' });
  const [books, setBooks] = useState([]);

  const columnDefs = [
    { field: 'title', sortable: true, filter: true },
    { field: 'author', sortable: true, filter: true },
    { field: 'year', sortable: true, filter: true },
    { field: 'isbn', sortable: true, filter: true },
    { field: 'price', sortable: true, filter: true },
    {
      headerName: 'Actions',
      cellRenderer: (params) => (
        <AwesomeButton
          type="secondary"
          size="small"
          onPress={() => deleteBook(params.data.key)}
        >
          Delete
        </AwesomeButton>
      ),
    },
  ];

  
  const baseUrl = 'https://bookstore-2df19-default-rtdb.europe-west1.firebasedatabase.app/books';

  useEffect(() => {
    fetch(`${baseUrl}.json`)
      .then((response) => response.json())
      .then((data) => {
        if (data) {
          const bookArray = Object.keys(data).map((key) => ({
            key,
            ...data[key],
          }));
          setBooks(bookArray);
        }
      });
  }, []);

  const inputChanged = (event) => {
    setBook({ ...book, [event.target.name]: event.target.value });
  };

  const addBook = () => {
    fetch(`${baseUrl}.json`, {
      method: 'POST',
      body: JSON.stringify(book),
    })
      .then((response) => response.json())
      .then((data) => {
        setBooks([...books, { key: data.name, ...book }]);
        setBook({ title: '', author: '', year: '', isbn: '', price: '' });
      });
  };

  const deleteBook = (key) => {
    fetch(`${baseUrl}/${key}.json`, {
      method: 'DELETE',
    }).then(() => {
      setBooks(books.filter((b) => b.key !== key));
    });
  };

  return (
    <>
      <h2>Bookstore</h2>
      <input placeholder="Title" name="title" value={book.title} onChange={inputChanged} />
      <input placeholder="Author" name="author" value={book.author} onChange={inputChanged} />
      <input placeholder="Year" name="year" value={book.year} onChange={inputChanged} />
      <input placeholder="ISBN" name="isbn" value={book.isbn} onChange={inputChanged} />
      <input placeholder="Price" name="price" value={book.price} onChange={inputChanged} />
      <AwesomeButton onPress={addBook}>Add Book</AwesomeButton>

      <div className="ag-theme-material" style={{ height: 400, width: 1200, marginTop: 20 }}>
        <AgGridReact
          rowData={books}
          columnDefs={columnDefs}
          theme="legacy"   
        />
      </div>
    </>
  );
}

export default App;