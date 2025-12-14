import React, { useEffect,useState } from 'react'

export default function App() {
  const [recipes,setRecipse]=useState([]);
 async function getRecapi() {
   const res = await fetch("http://dummyjson.com/recipes");
   const data = await res.json();
    setRecipse(data.recipes);
  }
  useEffect(
    ()=>{
      getRecapi()
    },[]
  )
  return (
    <section className="container py-5 my-5" id="products">
  <h2 className="text-center mb-5">Our Product</h2>

  <div className="row g-4">
    {
      recipes.map((data,index)=>{
        return(
              <div className="col-md-6 col-lg-4">
      <div className="card h-100">
        
        <img 
          src={data.image}
          className="card-img-top" 
          alt="Produk 1"
        />

        <div className="card-body d-flex flex-column">
          
          <h5 className="card-title">{data.name}</h5>

          <p className="card-text">
            Deskripsi singkat dari produk A yang menarik dan informatif.
          </p>

          <p className="fw-bold text-primary">{data.price}</p>

          <div className="mt-auto d-flex justify-content-between">

            <button 
              className="btn btn-primary" 
              data-bs-toggle="modal" 
              data-bs-target="#detailProdukA"
            >
              Lihat Detail
            </button>

            <a 
              href="#" 
              className="btn btn-success"
            >
              Beli Sekarang
            </a>

          </div>
        </div>

      </div>
    </div>
        )
      })
    }

  </div>
</section>

  )
}
