const cctvImage = "https://images.unsplash.com/photo-1581281877026-9e3a5ec8128a?w=1200&q=80"; // siswa masuk gerbang
const studentPhoto = "https://randomuser.me/api/portraits/men/32.jpg"; // foto siswa pria (bisa diganti wanita jika perlu)

function App() {
  return (
    <div className="min-h-screen md:pb-0 pb-10 md:h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex flex-col">
      <div className="min-h-screen flex-1 flex flex-col h-screen md:overflow-hidden md:flex-row">
        <div className="relative h-[85vh] md:h-[100vh] w-full md:w-[64%] p-3 md:p-6 flex flex-col">
          <div className="flex-1 bg-gray-900 rounded-3xl shadow-2xl overflow-hidden relative border-4 border-gray-700">
            <div className="w-full h-full z-[444] absolute bg-black/10">

            </div>
            <iframe
              src="https://www.youtube.com/embed/IojQ4gZB4rw?autoplay=1&mute=1&loop=1&controls=0&playlist=IojQ4gZB4rw"
              className="w-full h-full scale-[2]"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="CCTV Live Feed - Gerbang Masuk"
            />
            {/* Overlay Info */}
            <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent p-5">
              <div className="w-[92%] mt-4 mx-auto flex justify-between items-start">
                <div className='flex flex-col justify-start items-start text-left'>
                  <p className="text-md font-bold text-white">KAMERA 01 - GERBANG MASUK</p>
                  <p className="text-sm text-gray-200 flex items-center mt-1">
                    <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse mr-2"></div>
                    LIVE STREAM
                  </p>
                </div>
                <p className="text-lg font-mono text-white">07:45:23</p>
              </div>
            </div>

            {/* Highlight Box Wajah */}
            <div className="absolute w-[94%] h-[94%] top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 inset-20 border-4 border-emerald-400 border-dashed rounded-3xl opacity-60 pointer-events-none"></div>
          
            {/* Status Kamera */}
            <div className="w-[76vw] mx-auto md:mx-0 left-1/2 -translate-x-1/2 md:w-[86.5%] bottom-[8%] absolute md:bottom-[6%] md:left-1/2 mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="w-full h-max bg-white rounded-xl p-3 md:p-5 shadow-md text-center border border-gray-100">
                <p className="text-gray-600 text-sm">Status</p>
                <p className="text-2xl font-bold text-emerald-500 mt-1">ONLINE</p>
              </div>
              <div className="w-full bg-white rounded-xl p-3 md:p-5 md:flex hidden flex-col items-center justify-center shadow-md text-center border border-gray-100">
                <p className="text-gray-600 text-sm">Resolusi</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">1080p</p>
              </div>
              <div className="w-full bg-white rounded-xl p-3 md:p-5 md:flex hidden flex-col items-center justify-center shadow-md text-center border border-gray-100">
                <p className="text-gray-600 text-sm">FPS</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">30</p>
              </div>
              <div className="w-full bg-white rounded-xl p-3 md:p-5 shadow-md text-center border border-gray-100">
                <p className="text-gray-600 text-sm">Rekaman</p>
                <p className="text-2xl font-bold text-red-500 mt-1">ON</p>
              </div>
            </div>

          </div>

        </div>

        {/* Bagian Kanan - Profil Siswa */}
        <div className="w-full lg:w-2/5 p-3 md:p-6 flex flex-col">
          <div className="flex-1 border border-gray-700 bg-gradient-to-b from-gray-50 to-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            {/* Foto Siswa */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <img
                  src={studentPhoto}
                  alt="Foto Siswa"
                  className="w-48 h-48 rounded-full object-cover border-8 border-emerald-400 shadow-2xl"
                />
                <div className="absolute bottom-2 right-2 bg-emerald-400 text-emerald-900 px-5 py-2 rounded-full font-bold text-lg shadow-lg">
                  HADIR
                </div>
              </div>
            </div>

            {/* Data Siswa */}
            <div className="space-y-6 text-lg">
              <div>
                <p className="text-gray-500 text-sm">Nama Lengkap</p>
                <p className="text-2xl font-bold text-gray-800">Ahmad Rizki Pratama</p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">NIS / Nomor Induk Siswa</p>
                <p className="mt-4 text-xl font-mono text-gray-800 bg-gray-100 px-3 py-3 rounded-xl inline-block">
                  2024001234
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-sm">Kelas</p>
                <p className="text-2xl font-semibold text-gray-800">XII IPA 3</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;