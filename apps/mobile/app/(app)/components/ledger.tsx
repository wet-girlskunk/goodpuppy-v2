import {
  Text,
  View,
  FlatList,
} from "react-native";
import { useTheme } from "../../../src/theme";
import {
  useQuery,
  useQueryClient
} from "@tanstack/react-query";

import { LedgerItemProps } from './ledger-item';

import LedgerItem from './ledger-item';

import mockedJson from './mock-ledger-data.json'
import { useLedgers } from "../../../src/ledgers";

function renderLedgerItem({ item }: { item: LedgerItemProps }) {
  return (<LedgerItem id={item.id} quant={item.quant} reason={item.reason} created={item.created} givenToName={item.givenToName} givenByName={item.givenByName}/>)
}

export default function Ledger() {
  const { styles } = useTheme();
  /*
  // tmp jumk // TODO: make this actual not mock data
  const groupId = '39373df4-ee75-483c-967b-ddf78c1eccb9';
  const ledgerId = 'a-very-beautiful-uuid';
  const authToken = 'this-token-deserves-headpats'
  // eof jmk

  /*async function fetchLedger() {
    const requestOptions = {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`,
      }
    };

    // haha u rly think we are going to do networking here
    return mockedJson.items;

    // TODO: do the networking below here
    const url = new URL(`${window.location.protocol}//${window.location.hostname}:3000/api/ledger`);
    const response = await fetch(url, requestOptions);

    if (!response.ok) {
      throw new Error(`Network response was not ok. Response: ${response.status}`);
    }

    return response.json();
  };

  const { isPending, isError, data, error } = useQuery({
    queryKey: [`ledger-${ledgerId}`],
    queryFn: fetchLedger,
  });

  if (isPending) {
    return <Text>Loading ledger...</Text>
  }

  if (isError) {
    return (
      <View>
        <Text>Something went wrong loading the ledger.</Text>
        <Text>Error: {error.message}</Text>
      </View>
    );
  }*/

  const {entries, loading}= useLedgers();
  if (loading && entries === null) {
    return <Text style={styles.subh}>loading ledger...</Text>;
  }

  return (
    <FlatList
      data={entries ?? []}
      renderItem={renderLedgerItem}
      keyExtractor={item => item.id}
    />
  )
}