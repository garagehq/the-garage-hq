import React from "react";
/* eslint-disable react/display-name */
const getComponent = (node) => {
  switch (node.type) {
    case "root":
      return ({ children }) => <>{children}</>;

    case "paragraph":
      return ({ children }) => <p className="lh-paragraph">{children}</p>;

    case "emphasis":
      return ({ children }) => <em>{children}</em>;

    case "heading":
      return ({ children, depth = 2 }) => {
        const Heading = `h${depth}`;
        return (
          <Heading className="f6 mt4 futura-medium ttu">{children}</Heading>
        );
      };

    case "text":
      return ({ value }) => <>{value}</>;

    default:
      return ({ children }) => <>{children}</>;
  }
};

const Node = (node) => {
  const Component = getComponent(node);
  const { children } = node;

  return children ? (
    <Component {...node}>
      {children.map((child, index) => (
        <Node key={index} {...child} />
      ))}
    </Component>
  ) : (
    <Component {...node} />
  );
};

const MarkdownRenderer = (props) => <Node {...props.ast} />;

export default React.memo(MarkdownRenderer);
