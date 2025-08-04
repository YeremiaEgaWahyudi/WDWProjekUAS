import React, { Component } from 'react';

class AddPelajaran extends Component {
    state = {
        title: ''
    };

    handleChange = (e) => {
        this.setState({ title: e.target.value });
    };

    handleSubmit = (e) => {
        e.preventDefault();
        if (this.state.title) {
            this.props.add(this.state.title);
            this.setState({ title: '' }); // Reset input setelah submit
        }
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit} className="d-flex">
                <input
                    type="text"
                    value={this.state.title}
                    onChange={this.handleChange}
                    placeholder="Masukkan nama mata pelajaran"
                    className="form-control"
                />
                <button type="submit" className="btn btn-primary ms-2">Tambah</button>
            </form>
        );
    }
}

export default AddPelajaran;