import { authFirebase } from '../firebase';
import { useForm } from "react-hook-form";
import { dbFirebase } from "../firebase";
import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc } from "firebase/firestore";


import { useState } from 'react';
import { useEffect } from 'react';


const Dashboard = () => {

    const { register, handleSubmit, reset, formState: { errors } } = useForm()

    const [maquetas, setMaquetas] = useState([])




    const [id, setId]= useState("")






    const handleLogout = async () => {
        try {
            await authFirebase.signOut()
            window.location.href = "/"
        } catch (error) {
            console.log(error);
        }
    }

    const handleCreate = async (data) => {

        //id => actualizacion
        // caso contrario  => creacion

        try {

            if(id){
                //Actualizacion
                await updateDoc(doc(dbFirebase, "maquetas", id), data)   //aqui se le dice q actualice la info en base al id a firebase
                setId("")
                reset({
                    nombre: "",
                    imagen: "", 
                    precio: "", 
                    descripcion: ""  //con esto limpio los imputs del form, automaeticamente quedan vacios
                })

            }
            else{
                //Creacion
                await addDoc(collection(dbFirebase, "maquetas"), data)
                reset()
            }
            handleGet()
        } catch (error) {
            console.log(error);
        }
    }



    const handleGet = async () => {
        const querySnapshot = await getDocs(collection(dbFirebase, "maquetas"))
        const documentos = querySnapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
        console.log(documentos)
        setMaquetas(documentos)
    }



    const handleDelete = async (id) => {
        const confirmar = confirm("Estas seguro de eliminar?")
        if (confirmar){
            await deleteDoc(doc(dbFirebase, "maquetas", id))
            handleGet()
        }
    }



    const handleEdit=(maqueta) => {
        setId(maqueta.id)
        reset({
            nombre: maqueta.nombre,
            imagen: maqueta.imagen,
            precio: maqueta.precio,
            descripcion: maqueta.descripcion    /*esto es para el formulario, cada una de las opciones son los inputs del formulario*/
        })
    }




    useEffect(() => {
        handleGet()
    }, [])







    return (
        <>
            <section className="header_projects">
                <p>Bienvenido - </p>
                <div className="header-actions">
                    <button className="theme-toggle">🌙</button>
                    <button className="logout-btn" onClick={handleLogout}>Salir</button>
                </div>
            </section>

            <section className="container_projects">
                <section className="form-section">
                    <h4>Crear</h4>
                    <p>Módulo para crear maquetas</p>

                    <form className="route-form" onSubmit={handleSubmit(handleCreate)}>

                        <label>Nombre:</label>
                        <input type="text" placeholder="nombre de la maqueta"
                            name='nombre'
                            {...register("nombre", { required: true })}
                        />
                        {errors.nombre && <span className="errors">El nombre es requerido</span>}

                        <label>Imagen:</label>
                        <input type="url" placeholder="url de imagen de la maqueta"
                            name='imagen'
                            {...register("imagen", { required: true })}
                        />
                        {errors.imagen && <span className="errors">La imagen es requerido</span>}

                        <label>Precio:</label>
                        <input type="number" placeholder="precio de la maqueta"
                            name='precio'
                            {...register("precio", { required: true })}
                        />
                        {errors.precio && <span className="errors">El precio es requerido</span>}

                        <label>Descripción:</label>
                        <textarea placeholder="descripión de la maqueta"
                            name='descripcion'
                            {...register("descripcion", { required: true })}
                        />
                        {errors.descripcion && <span className="errors">La descripción es requerido</span>}

                        <input className="btn" type="submit" value="Enviar" ></input>
                    </form>
                </section>

                <section className="routes-section">

                    <h4>Listar</h4>

                    {maquetas.length ==0 ?  <div className="no-routes">No existen registros...</div> : ""}

                    <p>Módulo para listar maquetas</p>



                    {
                        maquetas.map((maqueta) => (
                            <div className="route-card" key={maqueta.id}>
                                <img src={maqueta.imagen} alt="maqueta" className="route-img" />
                                <div className="route-info">
                                    <p>Nombre:{maqueta.nombre}</p>
                                    <p>Precio:{maqueta.precio}</p>
                                    <p>Descripción:{maqueta.descripcion}</p>
                                </div>
                                <div className="route-actions">
                                    <button className="update-btn"
                                    onClick={()=>{handleEdit(maqueta)}}>      //aqui se hizo otro cambio, se puso onClick
                                        Actualizar</button>


                                    <button className="delete-btn"
                                        onClick={()=>{handleDelete(maqueta.id)}}
                                    >Eliminar</button>
                                </div>
                            </div>
                        ))
                    }

                </section>


            </section>
        </>
    )
}

export default Dashboard