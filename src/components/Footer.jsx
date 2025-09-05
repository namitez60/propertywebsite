const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4-.6-2.8-.9c-1.2 2.2-2.8 4-4.2 4.6-2.2.9-4.5 1-6.8 1-2.3 0-4.5-.5-6.8-1.4.6 2.3 2.2 4.4 4.7 5.5 2.5 1.1 5.2 1.1 7.8 0 2.6-1.1 4.8-2.8 6.5-5.1-1.4.6-2.8.9-4.2.9-1.4 0-2.8-.3-4-.9.6 1.1 1.5 2 2.8 2.5s2.8.8 4.2.5c1.4-.3 2.8-.9 4-1.7-1.4.9-2.8 1.4-4.2 1.7-1.4.3-2.8.3-4.2 0-1.4-.3-2.5-.9-3.4-1.7.9 1.4 2.2 2.5 4 3.3s3.9 1.1 6 0c2.1-.9 3.9-2.2 5.2-4 1.2-1.8 1.8-3.9 1.8-6 0-1.1-.2-2.2-.5-3.3-.9 1.4-2.2 2.5-3.9 3.3-1.7.9-3.6 1.1-5.5 1.1s-3.9-.5-5.5-1.4c-1.7-.9-3-2.2-4-4-.9-1.8-1.4-3.6-1.4-5.5 0-1.1.2-2.2.5-3.3C2.2 4 4 2.8 6 2.2c2-.5 4-.5 6 0s3.9 1.4 5.5 2.8c1.5 1.4 2.8 3 3.5 4.8z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

export default function Footer({ navigate }) {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">ProAuctions</h3>
            <p className="text-gray-400">
              Your premier destination for property auctions worldwide. Find, bid, and win your next property with us.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigate('home')}
                  className="text-gray-400 hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('browse-auctions')}
                  className="text-gray-400 hover:text-white"
                >
                  Auctions
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('about-us')}
                  className="text-gray-400 hover:text-white"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('contact')}
                  className="text-gray-400 hover:text-white"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Email: prathmesh200sharma@gmail.com</li>
              <li>Phone: 91-7566831331</li>
              <li>Address: Market number 7 Thandi Sadak, Shivpuri, M.P</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com" className="text-gray-400 hover:text-white"><FacebookIcon /></a>
              <a href="https://x.com/?lang=en-in" className="text-gray-400 hover:text-white"><TwitterIcon /></a>
              <a href="https://www.instagram.com" className="text-gray-400 hover:text-white"><InstagramIcon /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} ProAuctions. All rights to Prathmesh.</p>
        </div>
      </div>
    </footer>
  );
}









// const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>;
// const TwitterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4-.6-2.8-.9c-1.2 2.2-2.8 4-4.2 4.6-2.2.9-4.5 1-6.8 1-2.3 0-4.5-.5-6.8-1.4.6 2.3 2.2 4.4 4.7 5.5 2.5 1.1 5.2 1.1 7.8 0 2.6-1.1 4.8-2.8 6.5-5.1-1.4.6-2.8.9-4.2.9-1.4 0-2.8-.3-4-.9.6 1.1 1.5 2 2.8 2.5s2.8.8 4.2.5c1.4-.3 2.8-.9 4-1.7-1.4.9-2.8 1.4-4.2 1.7-1.4.3-2.8.3-4.2 0-1.4-.3-2.5-.9-3.4-1.7.9 1.4 2.2 2.5 4 3.3s3.9 1.1 6 0c2.1-.9 3.9-2.2 5.2-4 1.2-1.8 1.8-3.9 1.8-6 0-1.1-.2-2.2-.5-3.3-.9 1.4-2.2 2.5-3.9 3.3-1.7.9-3.6 1.1-5.5 1.1s-3.9-.5-5.5-1.4c-1.7-.9-3-2.2-4-4-.9-1.8-1.4-3.6-1.4-5.5 0-1.1.2-2.2.5-3.3C2.2 4 4 2.8 6 2.2c2-.5 4-.5 6 0s3.9 1.4 5.5 2.8c1.5 1.4 2.8 3 3.5 4.8z"/></svg>;
// const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>;

// export default function Footer() {
//   return (
//     <footer className="bg-gray-900 text-white">
//       <div className="container mx-auto px-6 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           <div>
         
//             <h3 className="text-lg font-bold mb-4">ProAuctions</h3>
            
//             <p className="text-gray-400">Your premier destination for property auctions worldwide. Find, bid, and win your next property with us.</p>
//           </div>
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
//             <ul className="space-y-2">
//               <li><a href="#" className="text-gray-400 hover:text-white">Home</a></li>
//            <li><a href="#" className="text-gray-400 hover:text-white">Auctions</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white">About Us</a></li>
//               <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
//             <ul className="space-y-2 text-gray-400">
//               <li>Email:prathmesh200sharma@gmail.com</li>
//               <li>Phone: 91-7566831331</li>
//               <li>Address: Market number 7 Thandi Sadak ,Shivpuri,M.P</li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
//             <div className="flex space-x-4">
//               <a href="https://www.facebook.com" className="text-gray-400 hover:text-white"><FacebookIcon /></a>
//               <a href="https://x.com/?lang=en-in" className="text-gray-400 hover:text-white"><TwitterIcon /></a>
//               <a href="https://www.instagram.com" className="text-gray-400 hover:text-white"><InstagramIcon /></a>
//             </div>
//           </div>
//         </div>
//         <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
//           <p>&copy; {new Date().getFullYear()} ProAuctions. All rights to Prathmesh.</p>
//         </div>
//       </div>
//     </footer>
//   );
// }