import React, { Component } from "react";

class Conditions extends Component {
  state = {
    count: 0,
    tags: [],
  };

  renderTags() {
    if (this.state.tags.length === 0) return "There are no tags!";

    return (
      <ul>
        {this.state.tags.map((tag) => (
          <li>{tag}</li>
        ))}
      </ul> 
    );
  }

  render() {
    return <>
    { this.state.tags.length === 0 && 'Please create a new tag!' }
    {this.renderTags()}
    </>;
  }
}

export default Conditions;
