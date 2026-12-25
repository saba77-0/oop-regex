export class Navbar {
  constructor(bgcolor, position, output) {
    this.bgcolor = bgcolor;
    this.position = position;
    this.output = output;
  }

  GetNavbar() {
    const container = document.querySelector(this.output);
    if (!container) return;

    const justifyMap = {
      'მარცხენა': 'flex-start',
      'ცენტრი': 'center',
      'მარჯვენა': 'flex-end'
    };

    const justifyValue = justifyMap[this.position] || 'flex-start';

    const navHTML = `
      <nav style="
        background-color: ${this.bgcolor};
        display: flex;
        justify-content: ${justifyValue};
        padding: 15px 30px;
        gap: 20px;
        color: white;
        font-family: sans-serif;
      ">
        <a href="#" style="color: white; text-decoration: none;">მთავარი</a>
        <a href="#" style="color: white; text-decoration: none;">ჩვენ შესახებ</a>
        <a href="#" style="color: white; text-decoration: none;">კონტაქტი</a>
      </nav>
    `;

    container.innerHTML = navHTML;
    return navHTML;
  }
}