import React from 'react';

function Example2({ goBack }) {
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-header">Example 2 Component</div>

                        <div className="card-body">
                            This is Example2 component!
                            <br />
                            <button 
                                className="btn btn-secondary mt-3" 
                                onClick={goBack}
                            >
                                Back to Example
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Example2;
