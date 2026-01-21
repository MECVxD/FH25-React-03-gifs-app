import type { FC } from "react";

interface Props {
  titleText: string;
  searches: string[];
}

export const PreviousSearches: FC<Props> = ({ titleText, searches }) => {
  return (
    <div className="previous-searches">
      <h2>{titleText}</h2>
      <ul className="previous-searches-list">
        {searches.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ul>
    </div>
  );
};
