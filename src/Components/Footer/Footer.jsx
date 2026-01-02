import { Component } from 'react';

class Footer extends Component {
  render() {
    return (
      <footer >
        <p>Copyright &copy; 2026 Developed by {this.props.nama} </p>
        <span>Make with <b style={{ color: 'red' }}>&#10084;</b></span>
      </footer>
    );
  }
}

export default Footer;