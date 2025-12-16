import Image from "next/image";

export default function Home() {
    return (
        <>
            <h1 className="text-2xl"> Hola Mundo </h1>
            <div>
                <form>
                    <label htmlFor="name"> Ingresa tu nombre </label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Nombre"
                        className=" border"
                    />
                    <button> Enviar </button>
                </form>
            </div>
        </>
    );
}
