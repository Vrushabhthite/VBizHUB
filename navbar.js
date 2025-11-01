// navbar.js
export function loadNavbar() {
  document.getElementById("navbar").innerHTML = `
  <nav style="background-color: gray; padding: 10px;">
      <a href="Home.html" style="color: white; margin-right: 15px; font-weight: bold;">Electronic Devices</a>
      <a href="SmartWatches_page.html" style="color: white; margin-right: 15px; font-weight: bold;">Smart Watch</a>
      <a href="Phon_Page.html" style="color: white; margin-right: 15px; font-weight: bold;">Phons</a>
      <a href="Laptop_page.html" style="color: white; margin-right: 15px; font-weight: bold;">Laptops</a>
      <a href="Microwave_page.html" style="color: white; margin-right: 15px; font-weight: bold;">Microwave</a>
      <a href="Lcd_Page.html" style="color: white; margin-right: 15px; font-weight: bold;">LCD</a>


    </nav>
  `;
}

