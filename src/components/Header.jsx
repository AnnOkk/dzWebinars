import {useState} from "react";
import ShoppingCart from "./ShoppingCart.jsx";

const Header = () => {
    const [book, setBook] = useState('');

    const handleBook = e => {
        e.preventDefault();
        console.log("Searching for:", book)
        setBook(book);
    }


    return (
        <div className="bg-gray-800 text-white p-4 ">
            <div className="flex items-center justify-between">

                <form className="flex items-center gap-2" onSubmit={handleBook}>
                    <input
                        type={"text"}
                        value={book}
                        onChange={e => setBook(e.target.value)}
                        className="border p-2 rounded text-white"
                    />
                    <button className={'bg-blue-500 px-5 py-2 rounded'} type="submit">Find book</button>


                </form>

                <ShoppingCart/>
            </div>
        </div>
    )
}

export default Header;