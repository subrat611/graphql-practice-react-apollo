import React from "react";
import { Layout, QueryResult } from "../components";
import { gql } from "../__generated__";
import { useQuery } from "@apollo/client";
import TrackCard from "../containers/track-card";

/**
 * Tracks Page is the Catstronautsh useQu home page.
 * We display a grid of tracks fetched witery with the TRACKS query
 */
const GET_TRACKS = gql(`
  query GetTracks {
    tracksForHome {
      id
      title
      thumbnail
      length
      modulesCount
        author {
          id,
          name,
          photo
        }
    }
  }
`);
const Tracks = () => {
  const { data, loading, error } = useQuery(GET_TRACKS);

  return (
    <Layout grid>
      <QueryResult error={error} loading={loading} data={data}>
        {data?.tracksForHome?.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </QueryResult>
    </Layout>
  );
};

export default Tracks;
