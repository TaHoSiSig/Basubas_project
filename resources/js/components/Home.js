
import React from 'react';
import ReactDOM from 'react-dom';
import Example2 from './Example';

function Example() {
    const [showExample2, setShowExample2] = useState(false);

    if (showExample2) {
        return <Example2 goBack={() => setShowExample2(false)} />;
    }

    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-header">Example Component</div>

                        <div className="card-body">
                            I'm an example component!
                            <br />
                            <button 
                                className="btn btn-primary mt-3" 
                                onClick={() => setShowExample2(true)}
                            >
                                Go to Example2
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Example;

if (document.getElementById('example')) {
    ReactDOM.render(<Example />, document.getElementById('example'));
}
